// 게시판 공통 설정. 아래 키는 브라우저 공개용이라 노출되어도 됩니다.
// (Supabase의 secret / service_role 키는 절대 이 파일에 넣지 마세요.)
const BOARD_URL = "https://jslojcwifjdlazqesupn.supabase.co";
const BOARD_KEY = "sb_publishable_aCTwYwD4qHOBmVq0iyEiEg_LkV4DjXS";

async function api(fn, args, token) {
  const headers = { apikey: BOARD_KEY, "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const r = await fetch(BOARD_URL + "/rest/v1/rpc/" + fn, { method: "POST", headers, body: JSON.stringify(args || {}) });
  if (!r.ok) { const e = new Error("서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요."); e.status = r.status; throw e; }
  return r.json();
}
// 요소 생성: 사용자 글은 항상 글자로만 넣어 코드가 실행되지 않게 함
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (v === true) el.setAttribute(k, "");
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) el.append(c);
  return el;
}
function day(s, time) {
  const o = { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" };
  if (time) Object.assign(o, { hour: "2-digit", minute: "2-digit", hour12: false });
  return new Date(s).toLocaleString("ko-KR", o);
}
// 버튼 중복 클릭 방지 + 오류 표시
async function run(btn, err, job) {
  btn.disabled = true; err.textContent = "";
  try { const r = await job(); if (r && r.ok === false) err.textContent = r.error; else return r || true; }
  catch (e) { err.textContent = e.status ? e.message : "연결하지 못했습니다. 인터넷 연결을 확인해 주세요."; if (e.status === 401 && window.onExpired) window.onExpired(); }
  finally { btn.disabled = false; }
  return null;
}
