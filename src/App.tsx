import { useState } from "react";

const App = () => {


  const [nameSurname, setNameSurname] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [cvv, setCvv] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Kart Üzerindeki İsim : ${nameSurname}\n` +
      `Kart Numarası: ${cardNumber}\n` +
      `Son Kullanma: ${month}/${year}\n` +
      `CVV: ${cvv}`
    );
  };


  return (
<form onSubmit={handleSubmit}
className="border border-gray-300 p-4 shadow-sm rounded-lg max-w-lg mx-auto">
  <h1 className="font-semibold text-2xl mb-2">Ödeme Bilgileri</h1>
  <p className="text-base text-gray-400 font-medium mb-6">Kredi kartı bilgilerinizi giriniz</p>
      <div className="grid grid-cols-1 gap-6 mb-6">
<div className="flex flex-col gap-2">
        <label htmlFor="nameSurname" className="font-semibold">
        Kart Üzerindeki İsim 
      </label>
      <input id="nameSurname" className="border border-gray-300 rounded-lg px-3 py-2" 
      type="text" 
      placeholder="Ahmet Yılmaz"
      value={nameSurname} 
      onChange={(e) => setNameSurname(e.target.value)} />
      
</div>
    <div className="flex flex-col gap-2">
        <label htmlFor="cardNmr" className="font-semibold">
        Kart Numarası
      </label>
       <input id="cardNmr" className="border border-gray-300 rounded-lg px-3 py-2"
         type="number"
         placeholder="0000 0000 0000 0000"
          value={cardNumber} 
          onChange={(e) => setCardNumber(e.target.value)} />
    </div>
    </div>
    <div className="grid grid-cols-3 gap-6 mb-6">
      
<div className="flex flex-col gap-2">
        <label htmlFor="monthS" className="font-semibold">Ay</label>
      <select className="border border-gray-300 rounded-lg px-3 py-2"
      value={month} id="monthS" 
      onChange={(e) => setMonth(e.target.value)}>
        <option value="AA">AA</option>
        <option value="01">01</option>
        <option value="02">02</option>
            <option value="03">03</option>
    <option value="04">04</option>
    <option value="05">05</option>
    <option value="06">06</option>
    <option value="07">07</option>
    <option value="08">08</option>
    <option value="09">09</option>
    <option value="10">10</option>
    <option value="11">11</option>
    <option value="12">12</option>

      </select>
</div>
<div className="flex flex-col gap-2">
  <label htmlFor="yearS" className="font-semibold">Yıl</label>
  <select className="border border-gray-300 rounded-lg px-3 py-2"
  value={year} id="yearS"
  onChange={(e)=>setYear(e.target.value)}>
    <option value="YY">YY</option>
    <option value="2025">2025</option>
    <option value="2026">2026</option>
    <option value="2027">2027</option>
    <option value="2028">2028</option>
    <option value="2029">2029</option>
    <option value="2030">2030</option>
  </select>
</div>
<div className="flex flex-col gap-2">
  <label htmlFor="cvvS" className="font-semibold">Güvenlik Kodu</label>
  <input id="cvvS" 
  className="border border-gray-300 rounded-lg px-3 py-2" 
  type="text" inputMode="numeric" maxLength={3} value={cvv} 
  placeholder="123"
  onChange={(e) => setCvv(e.target.value)}/>
</div>
    </div>
<button
type="submit"
className="w-full px-3 py-3 rounded-lg text-center bg-gray-900 text-white font-semibold"
>Şimdi Öde</button>
</form>
  );
};

export default App;
