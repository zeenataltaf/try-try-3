
import { portfolio } from "../../data/portfolio";
import Image from "next/image";
export default function Portfolio() {
  return (
    <div className="py-6">

      <h1>Portfolio</h1>
      <div className="grid">
        {portfolio.map(item => (
          <div key={item.title} className="card">
            <Image src={item.image} alt={item.title} width={500}
             height={300} 
             className="w-full rounded-xl object-cover"/>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}