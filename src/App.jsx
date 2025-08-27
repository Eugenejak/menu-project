function MenuItem({ name, price, nutritionalInfo }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
        <NutritionalInfo nutritionalInfo={nutritionalInfo} />
      </p>
    </>
  );
}

function Category({ title, foods }) {
  return (
    <>
      <h2>{title}</h2>
      {foods}
    </>
  );
}

const friedChicken = (
  <>
    <MenuItem
      name={"2pcs Fried Chicken Set"}
      price={"RM 10.00"}
      nutritionalInfo={{ calories: 540, protein: 31, carbs: 35, fat: 29 }} />
    <MenuItem
      name={"6pcs Nugget"}
      price={"RM 6.00"}
      nutritionalInfo={{ calories: 270, protein: 13, carbs: 16, fat: 16 }} />
  </>
)

const desserts = (
  <>
    <MenuItem
      name={"2pcs Brownies"}
      price={"RM 8.00"}
      nutritionalInfo={{ calories: 207, protein: 2, carbs: 33, fat: 6 }} />
    <MenuItem
      name={"1pc Cake"}
      price={"RM 5.00"}
      nutritionalInfo={{ calories: 270, protein: 1, carbs: 43, fat: 10 }} />
  </>
)

function NutritionalInfo({ nutritionalInfo }) {
  return (
    <>
      <p>Calories: {nutritionalInfo?.calories} kcal</p>
      <p>Protein: {nutritionalInfo?.protein} g</p>
      <p>Carbs: {nutritionalInfo?.carbs} g</p>
      <p>Fat: {nutritionalInfo?.fat} g</p>
    </>
  )
}

function App() {
  return (
    <>
      <h1>Uncle Haris Fried Chicken</h1>
      <Category title="Fried Chicken Meal Value" foods={friedChicken} />
      <Category title="Delicious Desserts" foods={desserts} />
    </>
  );
}

export default App;