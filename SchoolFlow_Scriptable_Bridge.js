// SchoolFlow — Scriptable JSON Bridge
// Сохраните этот скрипт в Scriptable.
// Экспортируйте SchoolFlow.json из приложения в iCloud Drive/Scriptable.
const fm = FileManager.iCloud();
const path = fm.joinPath(fm.documentsDirectory(), "SchoolFlow.json");
if (!fm.fileExists(path)) {
  const a = new Alert();
  a.title = "SchoolFlow";
  a.message = "Файл SchoolFlow.json не найден. Экспортируйте его из приложения и сохраните в iCloud Drive → Scriptable.";
  a.addAction("Понятно");
  await a.present();
} else {
  await fm.downloadFileFromiCloud(path);
  const data = JSON.parse(fm.readString(path));
  const a = new Alert();
  a.title = `SchoolFlow · ${data.className || "Класс"}`;
  a.message = `Предметов в понедельник: ${(data.schedule?.[0] || []).length}\nПредметов во вторник: ${(data.schedule?.[1] || []).length}\nИзменений по датам: ${Object.keys(data.overrides || {}).length}\nВыходных: ${(data.offDays || []).length}\n\nJSON успешно прочитан.`;
  a.addAction("Готово");
  await a.present();
}
