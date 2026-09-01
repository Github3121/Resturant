import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center gap-[45px] h-[100vh] overflow-hidden ">
        <div className="flex flex-col justify-center items-center mt-[64px]">
          <h1 className="text-[65px] font-bold caprasimo-regular uppercase">The Pooke Club</h1>
          <p className="text-[20px] font-arial uppercase">Delicious food for every mood</p>
        </div>
        <img src="/hero.png" width={1000} className="border-4 blur-[2px] hover:blur-[0px] border-white rounded-4xl brightness-50 hover:brightness-90 hover:scale-101 duration-300" />
      </div>
      <div className="flex justify-center items-center gap-[90px] bg-white py-[50px] px-[140px] border-b border-gray-100">
        <div>
          <h1 className="text-[45px] font-bold caprasimo-regular">A Matter of <div className="text-[#ac6508]">Taste</div></h1>
          <p className="text-[20px]">There's a reason our regulars <br />have been coming back for <br />more. Word of mouth has been <br />our only advertisement—but <br />happy mouths are the best <br />ambassadors!</p>
        </div>
        <div className="flex flex-col gap-[20px] bg-[#ffd230] text-[18px] px-[75px] py-[65px] rounded-2xl">
          <div className="flex flex-col justify-center items-start gap-1">
            <span className="bg-black rounded-full p-[10px_18px] text-white font-bold">1</span>
            <div>
              <h1 className="caprasimo-regular font-bold">Fresh, Seasonal Ingredients</h1>
              <p className="text-[14px]">Our menu follows the seasons, featuring the best <br />local produce available</p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-start gap-4">
            <span className="bg-black rounded-full p-[10px_18px] text-white font-bold">2</span>
            <div>
              <h1 className="caprasimo-regular font-bold">Comfort Food, Elevated</h1>
              <p className="text-[14px]">We have simple crowd-favorites on the menu—<br />but we do them well. Our flavors stand out, <br />guaranteed.</p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-start gap-4">
            <span className="bg-black rounded-full p-[10px_18px] text-white font-bold">3</span>
            <div>
              <h1 className="caprasimo-regular font-bold">Better Beverages</h1>
              <p className="text-[14px]">We're your cafe and barista in one, serving your <br />favorite cuppa by sun-up, and your cocktail-of-choice <br />by sundown.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white flex justify-center items-center flex-col gap-[90px] py-[70px]">
        <h1 className="text-[45px] font-bold">From Our <span className="text-[#ac6508]">Community</span></h1>
        <div className="flex justify-between items-center gap-[150px]">
          <div className="flex flex-col justify-center items-center gap-[21px] text-center">
            <div className="overflow-hidden w-[180px] h-[180px] rounded-full flex justify-center items-center"><img className="" src="https://assets.vegconom.de/media/wp-content/uploads/sites/3/2025/09/09092319/pexels-polina-tankilevitch-1-683x1024.jpg" /></div>
            <div>
              <h3 className="text-[18px] font-bold caprasimo-regular">Mara,regular <br />since 2015</h3>
              <p className="text-[12px]">Foodie is a huge part of my life. <br />The staff feels like family, and they <br />know just how I like my coffee - <br />and my gourmet burger fix!</p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-[21px] text-center">
            <div className="overflow-hidden w-[180px] h-[180px] rounded-full flex justify-center items-center"><img className="scale-180" src="https://macrofactor.com/wp-content/uploads/2022/09/Reverse-dieting-MacroFactor-featured-images.png" /></div>
            <div>
              <h3 className="text-[18px] font-bold caprasimo-regular">Brock, new in town</h3>
              <p className="text-[12px]">I stumbled upon Foodie when I <br />was exploring my new <br />neighborhood. Everyone was so <br />friendly, and the food was delish! <br />Will be back.</p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-[21px] text-center">
            <div className="overflow-hidden w-[180px] h-[180px] rounded-full flex justify-center items-start"><img className="scale-100" src="https://burger-food45.my.canva.site/images/a99b0e71442a6f5625cdf36c3dce4ab1.jpg" /></div>
            <div>
              <h3 className="text-[18px] font-bold caprasimo-regular">Steffi, lives around <br />the corner</h3>
              <p className="text-[12px]">So glad to have a neighborhood <br />cafe, hangout spot, and bar all in <br />one and nearby! Comfort food in a <br />comforting atmosphere - need I <br />say more?</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center gap-20 py-[130px]">
        <div className="flex flex-col justify-center items-center gap-[45px] mt-5">
          <h1 className="text-[45px] font-bold caprasimo-regular">
            On the <br />Menu
          </h1>
          <Link href={'/foods'}><button className="btn btn-neutral uppercase">View full menu</button></Link>
        </div>
        <div className="flex justify-between items-center gap-[30px]">
          <div className="relative">
            <div className="w-[250px] h-[350px] rounded-2xl overflow-hidden flex justify-center items-center"><img className="scale-200" src="https://cdn.pixabay.com/photo/2016/08/31/21/47/burger-1634705_960_720.jpg" /></div>
            <div className="absolute -bottom-15 left-0 bg-white rounded-2xl w-full py-5 flex flex-col justify-center items-center">
              <h3 className="text-[18px] font-bold caprasimo-regular">Gourmet Burgers</h3>
              <p className="text-[13px]">Packed with flavor and <br />cooked to perfection</p>
            </div>
          </div>
          <div className="relative">
            <div className="w-[250px] h-[350px] rounded-2xl overflow-hidden flex justify-center items-center"><img className="scale-210" src="https://external-preview.redd.it/can-the-ottawa-senators-snag-a-top-six-winger-in-free-agency-v0-bXGVwtV5vpoZ1ksD9t68LFrLzGatJlFnIw7HlP-OyNg.jpeg?width=1080&crop=smart&auto=webp&s=de4c900e2226322984ce9057520c5d5c75fddbd9" /></div>
            <div className="absolute -bottom-15 left-0 bg-white rounded-2xl w-full py-5 flex flex-col justify-center items-center">
              <h3 className="text-[18px] font-bold caprasimo-regular">Gourmet Burgers</h3>
              <p className="text-[13px]">Packed with flavor and <br />cooked to perfection</p>
            </div>
          </div>
          <div className="relative">
            <div className="w-[250px] h-[350px] rounded-2xl overflow-hidden flex justify-center items-start"><img className="scale-120" src="https://bachelorshub.my.canva.site/images/2e40a24c7d53e5c8a5954bebdc5566c3.jpg" /></div>
            <div className="absolute -bottom-15 left-0 bg-white rounded-2xl w-full py-5 flex flex-col justify-center items-center">
              <h3 className="text-[18px] font-bold caprasimo-regular">Gourmet Burgers</h3>
              <p className="text-[13px]">Packed with flavor and <br />cooked to perfection</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white">
        <div className="flex justify-center items-center py-[130px] gap-[30px]">
          <div className="relative">
            <div className="w-[250px] h-[350px] rounded-2xl overflow-hidden flex justify-center items-center"><img className="scale-150" src="https://www.cookedandloved.com/wp-content/uploads/2025/04/chicken-salad-wrap-hero-1.jpg" /></div>
            <div className="absolute -bottom-15 left-0 bg-[#ffd230] rounded-2xl w-full py-5 flex flex-col justify-center items-center">
              <h3 className="text-[18px] font-bold caprasimo-regular">Salad Wraps</h3>
              <p className="text-[13px]">A healthy, flavorful choice,<br />wrapped in freshness</p>
            </div>
          </div>
          <div className="relative">
            <div className="w-[250px] h-[350px] rounded-2xl overflow-hidden flex justify-center items-center"><img className="scale-210" src="https://www.marthastewart.com/thmb/kSPZGETPozIGwZJQuPP0Qzu2lnk=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/cacio-e-pepe-opener-mld109436_horiz-1222-425e28fdf7d4403abe05b1f6ab24d106.jpg" /></div>
            <div className="absolute -bottom-15 left-0 bg-[#ffd230] rounded-2xl w-full py-5 flex flex-col justify-center items-center">
              <h3 className="text-[18px] font-bold caprasimo-regular">Pasta Classics</h3>
              <p className="text-[13px]">Bold flavors meet perfectly<br />al dente pasta</p>
            </div>
          </div>
          <div className="relative">
            <div className="w-[250px] h-[350px] rounded-2xl overflow-hidden flex justify-center items-center"><img className="scale-210" src="https://www.dominos.jp/ManagedAssets/JP/product/Q1HA/JP_Q1HA_en_hero_16695.png?v850054500" /></div>
            <div className="absolute -bottom-15 left-0 bg-[#ffd230] rounded-2xl w-full py-5 flex flex-col justify-center items-center">
              <h3 className="text-[18px] font-bold caprasimo-regular">Pizza Bestsellers</h3>
              <p className="text-[13px]">Big on flavor with that perfect <br />cheesy stretch and crispy crust</p>
            </div>
          </div>
          <div className="relative">
            <div className="w-[250px] h-[350px] rounded-2xl overflow-hidden flex justify-center items-center"><img className="scale-150" src="https://www.tasteofhome.com/wp-content/uploads/2025/07/30-Summer-Desserts-That-Are-No-Bake-and-Oh-So-Easy_TOHcom23_27515_P2_MD_03_22_6b.jpg?fit=750%2C750" /></div>
            <div className="absolute -bottom-15 left-0 bg-[#ffd230] rounded-2xl w-full py-5 flex flex-col justify-center items-center">
              <h3 className="text-[18px] font-bold caprasimo-regular">Desserts</h3>
              <p className="text-[13px]">Pick from old-school treats and <br />fun new flavors</p>
            </div>
          </div>
        </div>
      </div>
      <div className="fixed flex justify-between gap-[55px] items-center bottom-10 left-1/2 -translate-x-1/2 py-2 px-10 rounded-2xl">
        <Link href={'/orders'}><button className="btn rounded-full p-[21px] text-[18px] bg-[#0000003f] shadow hover:bg-white hover:text-black duration-300 backdrop-blur-[2px] border border-white text-white">Order List</button></Link>
        <Link href={'/foods'}><button className="btn rounded-full p-[21px] text-[18px] bg-[#0000003f] shadow hover:bg-white hover:text-black duration-300 backdrop-blur-[2px] border border-white text-white">View our Food Items</button></Link>
        <Link href={'/about'}><button className="btn rounded-full p-[21px] text-[18px] bg-[#0000003f] shadow hover:bg-white hover:text-black duration-300 backdrop-blur-[2px] border border-white text-white">About us</button></Link>
      </div>
    </>
  );
}
