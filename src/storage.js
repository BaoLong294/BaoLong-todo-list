export function loadData() {
  if (!localStorage.getItem("todoListData")) return null;

  const dataString = localStorage.getItem("todoListData");
  const data = JSON.parse(dataString);

  return data;
}

export function saveData(data) {
  const dataString = JSON.stringify(data);
  localStorage.setItem("todoListData", dataString);
}
