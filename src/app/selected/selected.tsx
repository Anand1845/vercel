// import {Info} from "./info"
// export const Selected = ({ item }) => {

//   let obj;
//   let row;
//   for (row of item) {
//     if (row.id === stObj?.id) {
//       obj = row;
//     }
//   }
//   let saved:string|null;
//   saved = JSON.parse(localStorage.getItem("saved_items")) || null;
//   if (saved === null) {
//     saved = [];
//   }
//   function setItem() {
//     alert("Item Added to Cart");
//     saved.push(obj);
//     localStorage.setItem("saved_items", JSON.stringify(saved));
//   }

//   return (
//     <section className="w-full bg-black text-white">
//       <div className="flex flex-col gap-5 p-8 md:flex-row">
//         <div>
//           <div className="row-span-2 md:col-span-4">
//             <div className="relative block aspect-square h-full w-full">
//               <div className="relative flex h-full w-full items-center justify-center rounded-lg bg-white hover:border-blue-600 dark:bg-black">
//                 <img
//                   className="relative h-full w-full object-contain duration-300 hover:scale-105"
//                   src={obj?.image}
//                   alt=""
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="md:max-w-[50%]">
//           <div className="my-5 border-b pb-4 dark:border-neutral-700">
//             <h1 className="my-4 font-semibold text-5xl">{obj?.title}</h1>
//             <p className="w-[6rem] rounded-full bg-[#2563eb] p-[.4rem]">
//               {obj?.price}
//             </p>
//           </div>
//           <div className="mb-6">
//             <p className="mb-4">Color</p>
//             <div>
//               <Info value="Black" />
//               <Info value="White" />
//               <Info value="Blue" />
//             </div>
//           </div>
//           <div className="mb-6">
//             <p className="mb-4">Size</p>
//             <div>
//               <Info value="XS" />
//               <Info value="S" />
//               <Info value="M" />
//               <Info value="L" />
//               <Info value="XL" />
//               <Info value="XXL" />
//               <Info value="XXXL" />
//             </div>
//           </div>
//           <p className="font-semibold text-sm dark:text-neutral-300">
//             {obj?.description}
//           </p>
//           <button
//             onClick={setItem}
//             type="button"
//             className="my-4 w-full rounded-full bg-[#2563eb] p-[.6rem] text-center font-semibold"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };
