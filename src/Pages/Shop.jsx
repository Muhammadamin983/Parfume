import b1 from './/img/b1.png'
import b2 from './/img/b2.png'
import b3 from './/img/b3.png'
import b4 from './/img/b4.png'
import b5 from './/img/b5.png'
import b6 from './/img/b6.png'
import b7 from './/img/b7.png'
import b8 from './/img/b8.png'
import b9 from './/img/b9.png'
import b10 from './/img/b10.png'
import b11 from './/img/b11.png'
import b12 from './/img/b12.png'

export default function Shop() {
  let shop =[
    {
      id:1,
      img:b1,
      name:'parfume1',
      price:1000
    },
    {
      id:2,
      img:b2,
      name:'parfume2',
      price:2000
    },
    {
      id:3,
      img:b3,
      name:'parfume3',
      price:3000
    },
    {
      id:4,
      img:b4,
      name:'parfume4',
      price:4000
    },
    {
      id:5,
      img:b5,
      name:'parfume5',
      price:5000
    },
    {
      id:6,
      img:b6,
      name:'parfume6',
      price:6000
    },
    {
      id:7,
      img:b7,
      name:'parfume7',
      price:7000
    },
    {
      id:8,
      img:b8,
      name:'parfume8',
      price:8000
    },
    {
      id:9,
      img:b9,
      name:'parfume9',
      price:9000
    },
    {
      id:10,
      img:b10,
      name:'parfume10',
      price:10000
    },
    {
      id:11,
      img:b11,
      name:'parfume11',
      price:11000
    },
    {
      id:12,
      img:b12,
      name:'parfume12',
      price:12000
    },
  ]
  
  return (
    <div className='bg-black flex justify-around items-center flex-wrap gap-[65px]'>
      {shop.map( things => (
        <div key={things.id} className='card w-[260px] h-[455px] bg-slate-900 rounded-[5px] flex justify-center items-center flex-col'>
          <img src={things.img} alt="" className='w-[260px] h-[360px)' />
          <p className='text-white text-[20px]'>{things.name}</p>
          <p className='text-[orange]'>{things.price}$</p>
        </div>
      ))}
    </div>
  )
}
