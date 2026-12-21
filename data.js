// عدّلي الأسعار من هنا (بالجنيه). الأرقام دي تجريبية: حطي الحقيقية وبعدها خلي demo:false
window.PRICES = {
  demo: true,
  whatsapp: "", // رقم الشركة بكود الدولة، مثال 2010xxxxxxxx
  transportPerDay: 300,
  hotels: [
    { name: "Sample 3-star hotel", night: 1500 },
    { name: "Sample 4-star hotel", night: 3000 },
    { name: "Sample 5-star hotel", night: 6000 }
  ],
  tickets: {
    "Giza Pyramids": 500, "Saqqara": 400, "Grand Egyptian Museum": 800,
    "Karnak": 400, "Luxor Temple": 350, "Valley of the Kings": 500,
    "Abu Simbel": 500, "Philae": 400, "Citadel of Qaitbay": 150,
    "Bibliotheca Alexandrina": 100
  }
};
