// Massivni e'lon qilish
let fruits = ['olma', 'banan', 'gilos', 'shaftoli'];

// Massivning boshlang'ich uzunligini ko'rsatish
alert("Boshlang'ich Arrayning uzunligi: " + fruits.length);

// Elementni o'chirishni tasdiqlash
let confirmation = confirm("Sizning ma'lumotlarni o'chirishni tasdiqlang?");

// Agar foydalanuvchi "OK" tugmasini bossa (true qaytsa)
if (confirmation) {
  // pop() metodi yordamida massivdan oxirgi elementni o'chirish
  let removedItem = fruits.pop();
  
  // Olib tashlangan element va yangi uzunlikni ko'rsatish
  alert("Olib tashlandi: " + removedItem + ". Yangi array uzunligi: " + fruits.length);
  
  // Konsolga natijani chiqarish
  console.log(fruits);
} else {
  // Agar "Bekor qilish" bosilsa
  alert("Amal bekor qilindi. Array o'zgarishsiz qoldi.");
  console.log(fruits);
}