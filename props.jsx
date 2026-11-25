export default function ProductCard({ title, price, isNew }) {
    return (
    <div className="rounded-lg border p-4"></div>
      <h3 className="font-bold">{title}</h3>
     < p>{price} ₸</p> 
       {isNew && <span className="text-violet-600">Новинка</span>}
    </div>
 );
}







import ProductCard from "./ProductCard";
  return (
  <div className="rounded-lg border p-4"></div>
    <h3 className="font-bold">{title}</h3>
    {isNew && <span className="text-violet-600">Новинка</span>}
   </div>
  );
}




import ProductCard from "./ProductCard";

export default function Menu() {
   return (
     <div className="flex gap-4"></div>
       <ProductCard title="Капучино" price={1200} isNew={false} />
       <ProductCard title="Раф лавандовый" price={1600} isNew={true} />
       <ProductCard title="Чай с чабрецом" price={800} isNew={false} />
    </div>
    );
}
