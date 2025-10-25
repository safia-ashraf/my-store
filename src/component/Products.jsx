import React from 'react'
import "./Products.css"
let items = [
    
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/b33834520d5e57524d8c46159505daba.jpg_400x400q80.jpg_.avif",
        title: "Laptop Backpack",
        description: "Waterproof & durable travel bag for 15.6-inch laptops.",
        price: "Rs. 1899",
        discount: "Rs. 3899",
        store: "Orin Official Store",
    },
    
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/61d34a7c7d19154b1554403b37fe36da.jpg_400x400q80.jpg_.avif",
        title: " Water Bottle Portable Bottle ",
        store: "GadgetX",
        description: "Adjustable tripod for phone photography.",
        price: "Rs. 773",
        discount: "Rs. 1,250",
    },
   
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/e722879f290537184d7c6c2ce46e4715.png_400x400q80.png_.avif",
        title: "Airpods Air Pro 3rd Gen TWS Pro 3rd Gen TWS",
        store: "GameHub",
        description: "Surround sound, mic, RGB lights.",
        price: " Rs. 1400",
        discount: "Rs. 200",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/3b272afce22ad6b535094f7edb7a691f.png_400x400q80.png_.avif",
        title: "Mini Briefcase-Style Aluminum ",
        description: "Bluetooth earbuds with deep bass and noise cancellation.",
    store: "SoundHub",
        price: "Rs.500",
        discount: "Rs.700",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/S409850c953ca4587903bacdd650616bd7.jpg_400x400q75.avif",
        title: "Colourful Stationary Pack ",
        description: "Smooth writing fine-tip pointer pens, ideal for office or school.",
    store: "Daraz",
        price: "Rs.499",
        discount: "Rs.600",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/807bac175b636385c997e672a2854306.jpg_400x400q75.avif",
        title: "CUSTOMIZED NAME PEN WITH BOX PACKING",
          description: "Durable spiral notebook for students and professionals.",
    store: "Daraz",
        price: "Rs.299",
        discount: "Rs.400",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/8274f568e48fcf81020a2197b5d5aa4a.jpg_400x400q75.avif",
        title: "Business Card  ",
        description: "Elegant stainless steel card holder for professionals.",
    store: "Daraz",
        price: "Rs.399",
        discount: "Rs.1000",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/8265c3f66d88f8f1e8107736fd74c14c.png_400x400q75.avif",
        title: "WD 1TB External Hard Drive",
         description: "Portable hard drive with USB 3.0 connectivity.",
    store: "Western Digital",
        price: "Rs.150",
        discount: "Rs.200",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/835a88c1361be1c72b83845023a903d9.jpg_400x400q75.avif",
        title: "Book stand to save books on table",
        price: "Rs.400",
        discount: "Rs.600",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/S18807b43549f4bcda55294db48091308l.jpg_400x400q75.avif",
        title: "Desktop Organizer Storage Box .keep you desk clean ",
         description: "Short romantic story summary",
         store:"kitab",
        price: "Rs.399",
        discount: "Rs.500",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/S49d5649907a74aeb818d83ac0ed70ffd9.jpg_400x400q80.jpg_.avif",
        title: "girls bag for office college university students",
        price: "Rs.500",
        discount: "Rs.900",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/c83421d44e66a6b75aa7c2c05a2e9ffa.jpg_400x400q80.jpg_.avif",
        title: "3D New Design Wooden Wall Clock Watch For Home Decor And Offices by haiqa Store",
        price: "Rs.500",
        discount: "Rs.800",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/ca3561b911c0cbba9c7d06a81e62bd2a.jpg_400x400q80.jpg_.avif",
        title: "Disposable Paper Soap Sheets in Tube ",
        price: " Rs. 129",
        discount: "Rs. 250",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/S39114a220c9043e2877caf14866c35efU.jpg_400x400q80.jpg_.avif",
        title: "Pack of 2 Creative Mosquito Coil Holder Stable ",
        price: "Rs.150",
        discount: "Rs.250",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/184237cd1daec4f8c353c9148943c246.jpg_400x400q80.jpg_.avif",
        title: "Cat Litter Sifting Scoop - Pack of 4 - Multicolor",
        price: "Rs.150",
        discount: "Rs.200",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/c5ae45dbc61f2c06af94d68c3b2912d4.jpg_400x400q80.jpg_.avif",
        title: "Silicone Suction Pad Phone Holder Self-Adhesive Rubber Mat 8x5.5cm",
        price: "Rs.129",
        discount: "Rs.200",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/fc5b5492e885f00937f97dff58f11d32.jpg_400x400q75.avif",
        title: "butterfly glass straw use, clean ,store, ",
        price: "Rs.1200",
        discount: "Rs.1500",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/a34b39aed52cd683f74dc83b97285238.jpg_400x400q75.avif",
        title: "“Uptrend Transparent Anti-Glare UV400 Eyeglasses",
        price: "Rs.500",
        discount: "Rs.800",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/e9ee60613ac6b3f6cce19c513fd3ba15.jpg_400x400q75.avif",
        title: "“Uptrend Transparent Anti-Glare UV400 Eyeglasses  ",
        price: "Rs.400",
        discount: "Rs.600",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/84ca4ca6283dbac8bd5f17b5b61fd2fb.jpg_400x400q80.jpg_.avif",
        title: "26cm Ring Light With Phone Holder & 3 Shades Of Colour For Videos Photography Studio & Lightining",
        price: "Rs.1200",
        discount: "Rs.1500",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/a47eddcc28ef9d47e11ae0b714e1f1b6.jpg_400x400q80.jpg_.avif",
        title: "Automatic Sensor Light Night , Automatic Color Changing , Romantic Flower ",
        price: "Rs.500",
        discount: "Rs.700",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/2e4a98aec64c271d0f583079f7830d75.jpg_400x400q80.jpg_.avif",
        title: "AirPods Max Wireless Bluetooth Headphones | Premium Sound ",
        price: "Rs.2000",
        discount: "Rs.2500",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/50a534fa56a86c0388b44a6bc372ad04.jpg_400x400q80.jpg_.avif",
        title: "Pack of 3 Decorative Butterfly Wall Shelf, Latest Butterfly Candle Stand, ",
        price: "Rs.300",
        discount: "Rs.500",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/42af3489c5ee4280e3507b3306654283.jpg_400x400q80.jpg_.avif",
        title: "Mobile & Tablet Holder | Premier Quality Produc",
        price: "Rs.350",
        discount: "Rs.450",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/873c28a80b7efc0efad00b9e3e1522f1.jpg_400x400q80.jpg_.avif",
        title: "Shoe Brush Automatic Liquid Discharge Deep Cleaning ",
        price: "Rs.400",
        discount: "Rs.600",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/e0ee1634fc27a9c167bc0a749d405804.jpg_400x400q80.jpg_.avif",
        title: "Bubble Gun Birthday gift",
        description: "Fitness tracker with heart rate and call features.",
    store: "TechMart",
        price: "Rs.1200",
        discount: "Rs.1500",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/ede510b0480030eb4e55c6b0b75fc69e.png_400x400q80.png_.avif",
        title: "Fashion Man Small Chest Bag Phone Pocket",
        price: "Rs.600",
        discount: "Rs.800",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/6107f095b45c779ba9c28b769460ca59.jpg_400x400q75.avif",
        title: "A9 Mini Camera with stand save your moments  ",
        price: "Rs.1500",
        discount: "Rs.1700",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/4ab65420a3d6a6a5f5c6b801646ebe81.jpg_400x400q80.jpg_.avif",
        title: " glasses cleaner . made of selicon",
        price: "Rs.155",
        discount: "Rs.350",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/fbd03319531804d10f1bbd15e9cea349.jpg_400x400q80.jpg_.avif",
        title: "Manual Water Pump easy life style",
        price: "Rs.550",
        discount: "Rs.700",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/ad235507f2d5f3c6c262454302e8b1d3.jpg_400x400q80.jpg_.avif",
        title: "Dustproof Fabric Microwave Oven Cover with Bonus Storage Pockets",
        price: "Rs.159",
        discount: "Rs.330",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/c11ff8816ed3fba2163cc88d4eddee7c.jpg_400x400q80.jpg_.avif",
        title: "Mobile charging stand remote holder ",
        price: "Rs.150",
        discount: "Rs.200",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/94608a6dcb5d2375a0f714e98fdfacf8.jpg_400x400q80.jpg_.avif",
        title: "Hot selling Wallet for Men Leather RFID Blocking Bifold Stylish Wallet for Boys",
        price: "Rs.606",
        discount: "Rs.800",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/a47eddcc28ef9d47e11ae0b714e1f1b6.jpg_400x400q80.jpg_.avif",
        title: "Automatic Sensor Light Night , Automatic Color Changing , Romantic Flower ",
        price: "Rs.500",
        discount: "Rs.700",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/e81b1afa699d83cf7adc843aea12d4bc.jpg_400x400q80.jpg_.avif",
        title: "Best Leather wallet for men stylish leather purse for men",
        price: "Rs.516",
        discount: "Rs.750",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/S346e6f3f4d78457dae7bab183158cc13x.jpg_400x400q80.jpg_.avif",
        title: "Silicon Suction Pad Phone Holder .make easy to take picks .",
        price: "Rs.96",
        discount: "Rs.150",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/dfb89edc3ebdfa176439ff338ffa9cb1.jpg_400x400q80.jpg_.avif",
        title: "Ear Wax Cleaning Kit, 6 Pcs Ear Pick Tools,",
        price: "Rs.137",
        discount: "Rs.200",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/86cc0d18f0aaf2ddb8d7381ceabb8691.jpg_400x400q80.jpg_.avif",
        title: "LCD Writing Tablet 8.5 Inch",
        price: "Rs.1000",
        discount: "Rs.1200",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/Sfa76f9c3f93d471ca269cdf2b8cac0eab.jpg_400x400q80.jpg_.avif",
        title: "Kids Microphone .easy to use ,amazing sound. ",
        price: "Rs.500",
        discount: "Rs.700",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/6d7ed11cd11543c8592839ee0fb0818b.jpg_400x400q80.jpg_.avif",
        title: "Beautiful Glass Bottle Water Bottle with Vacuum Flask",
        price: "Rs.899",
        discount: "Rs.1000",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/64f57760e8bc75a24582890388609580.jpg_400x400q80.jpg_.avif",
        title: "Soft Bullet Toy Manual Lunch Gun Children",
        price: "Rs.400",
        discount: "Rs.600",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/14abf3b65484aa1672aae4b9f0539358.jpg_400x400q80.jpg_.avif",
        title: "Trendy PU Leather Half-Moon Shoulder Bag",
        price: "Rs.899",
        discount: "Rs.1200",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/Sc806f332c20441158b3699ea126dab6dB.jpg_400x400q80.jpg_.avif",
        title: "P47 Wireless Bluetooth Headphones ",
        price: "Rs.800",
        discount: "Rs.1299",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/8fd7396019a2644e2a2ec30000660e83.jpg_400x400q80.jpg_.avif",
        title: "Bluetooth Shutter Camera . easly conected.",
        price: "Rs.1200",
        discount: "Rs.1500",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/4821a66b4131d054263323dc0b582e7f.jpg_400x400q80.jpg_.avif",
        title: "300,000 Saving Box .save and complete dreams ",
        price: "Rs.299",
        discount: "Rs.400",
    },
    {
        image: "https://img.drz.lazcdn.com/g/kf/S617bc4d0a76c48759db935a14617f2bfV.jpg_400x400q80.jpg_.avif",
        title: "Imported Electric Kettle .make your life easy",
        price: "Rs.1200",
        discount: "Rs.1400",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/8265c3f66d88f8f1e8107736fd74c14c.png_400x400q75.avif",
        title: "Instaorder - 5 Pcs Different Style Calligraphy Qalams ",
        price: "Rs.150",
        discount: "Rs.200",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/6d7ed11cd11543c8592839ee0fb0818b.jpg_400x400q80.jpg_.avif",
        title: "Beautiful Glass Bottle Water Bottle with Vacuum Flask",
        price: "Rs.899",
        discount: "Rs.1000",
    },
    {
        image: "https://img.drz.lazcdn.com/static/pk/p/e0ee1634fc27a9c167bc0a749d405804.jpg_400x400q80.jpg_.avif",
        title: "Bubble Gun Birthday gift 36 Holes",
        store: "DecorHub",
        description: "Decorative fairy lights for rooms.",
        price: "Rs.1200",
        discount: "Rs.1500",
    },
    
    {
        image: "https://img.drz.lazcdn.com/g/kf/Sfa76f9c3f93d471ca269cdf2b8cac0eab.jpg_400x400q80.jpg_.avif",
        title: "Kids Microphone .easy to use /",
        store: "ChargePro",
        description: "Fast Qi charging pad for Android & iPhone.",
        price: "Rs.500",
        discount: "Rs.700",

    },
]
function Products() {
  return (
    <div className='heading'>
      <h1>My Store</h1>
      <div className="map">
            {
                items.map((mystore)=>{
                    return <Boxes {...mystore}/>
                    })
                }
        </div>
  
    </div>
  )
}
export default Products



function  Boxes(props) {
    console.log(props)
  return (
    <div className='box'>
        <img src={props.image} alt="" />
        <p>{props.title}</p>
        <h4>{props.price}</h4>
        <h5>{props.discount}</h5>
        <p>{props.description}</p>
         <p> {props.store}</p>
    </div>
  )
}

// export default  boxes
