const Mp = () => {
  const arr = [1, 2, 3, 4, 5, 6, 7];

  return (
    <ul>
        {
           arr.map((e,index)=>(
            <li key={index}>{e}</li>
           ))
        }
    </ul>
  );
};
export default Mp
