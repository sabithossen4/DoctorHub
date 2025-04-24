import toast from "react-hot-toast";

const getStoredBook = () =>{
    const storedBookSTR = localStorage.getItem("readList");
    if (storedBookSTR) {
      const storedBookData = JSON.parse(storedBookSTR);
      return storedBookData;
  }
  else {
      return [];
  }
}

const addToStoredDB = (id) =>{
  const storedBookData = getStoredBook();

  if (storedBookData.includes(id)) {
    // console.log("hello")
    toast.error('  Already Appointment Added!')
}
else {
    storedBookData.push(id);   
    const data = JSON.stringify(storedBookData); 
    // console.log(data)   
    localStorage.setItem("readList",data)
    toast.success('Appointment Added Successfully!')
}   
}

export const removeFavorite = (id) => {
  
  const favorites = getStoredBook()  
  // console.log(id)
  // console.log(favorites)
  const remaining = favorites.filter(book => book !== String(id)); 
  // console.log(remaining) 
  localStorage.setItem('readList', JSON.stringify(remaining))
  toast.error('Appointment Canceled')
}

export { addToStoredDB,getStoredBook };
