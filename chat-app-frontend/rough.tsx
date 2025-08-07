// function filterByCriteria<T>(arr:T[],criteria:Partial<T>):T[]{

//   return arr.filter(item=>{
//     const keys= Object.keys(criteria)as (keyof T)[];
//     return keys.every(key=>item[key]===criteria[key]);
//   });
// }

// const users=[
//   {name:"Alice",age:25,city:"New York"},
//   {name:"Bob",age:30,city:"Los Angeles"},
//   {name:"Charlie",age:35,city:"New York"},
//   {name:"David",age:30,city:"Chicago"}
// ];

// const filteredUsers=filterByCriteria(users,{city:"Los Angeles"});

// //groupBy function to group items in an array by a specific key
// function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
//   return arr.reduce((acc, curr) => {
//     const group = curr[key] as string;
//     acc[group] = acc[group] || [];
//     acc[group].push(curr);
//     return acc;
//   }, {} as Record<string, T[]>);
// }


// //SortBy Function to sort an array of objects by a specific key
// function sortBy<T>(arr:T[],key:keyof T):T[]{
//   return [...arr].sort((a,b)=>{
//     const aval=a[key];
//     const bval=b[key];

//     if(aval < bval) return -1;
//     if(aval > bval) return 1;
//     return 0;
//   });
// }



// function uniqueBy<T, K extends keyof any>(array: T[], getKey: (item: T) => K): T[] {
//   const seen = new Set<K>();
//   return array.filter(item => {
//     const key = getKey(item);
//     if (seen.has(key)) return false;
//     seen.add(key);
//     return true;
//   });
// }

// function partition<T>(array: T[], predicate: (item: T) => boolean): [T[], T[]] {
//   return array.reduce<[T[], T[]]>(
//     (result, item) => {
//       result[predicate(item) ? 0 : 1].push(item);
//       return result;
//     },
//     [[], []]
//   );
// }
