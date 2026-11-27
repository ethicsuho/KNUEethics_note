console.log("수업 노트 시작!");


/* ───────── 1. 다크모드 (두 페이지 모두) ───────── */
const darkBtn = document.querySelector("#darkBtn");

darkBtn.addEventListener("click", () => {
  // body에 .dark를 붙였다 뗐다 → CSS가 어두운 색으로 바꿈
  document.body.classList.toggle("dark");
});


/* ───────── 2. 햄버거 메뉴 (두 페이지 모두) ───────── */
const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  // 메뉴에 .open을 붙였다 뗐다 → 좁은 화면에서 메뉴가 펼쳐짐
  menu.classList.toggle("open");
});


/* ───────── 3. 수업내용 줄 선택 (lec.html) ───────── */
// 수업내용 표의 줄(.lec-row)을 모두 찾는다
// (index.html에는 줄이 없으므로 아무 일도 일어나지 않음)
const lecRows = document.querySelectorAll(".lec-row");

lecRows.forEach(row => {
  row.addEventListener("click", () => {
    // 누른 줄에만 .selected를 붙였다 뗐다 → 그 줄만 초록색
    row.classList.toggle("selected");
  });
});
