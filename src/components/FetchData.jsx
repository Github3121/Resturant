const FetchData = async () => {
    const foodData = await fetch('https://raw.githubusercontent.com/Github3121/Resturant/refs/heads/main/public/foods.json');
    const res = await foodData.json();
    const rocs = res.menu;
    return rocs;
};

export default FetchData;