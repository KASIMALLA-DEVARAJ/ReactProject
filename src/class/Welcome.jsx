import { useState, useEffect } from 'react';


// function Welcome (){

//     let[joke,setJoke] = useState('');

//     useEffect(()=>{
//         const key = import.meta.enc.VITE_API_KEY;

//         async function fetchData(){

//             let res = await fetch("https://official-joke-api.appspot.com/jokes/random");
//             let data = await res.json();

//             setJoke(`${data.setup} ${data.punchline}`);


            
//         }
//         fetchData();


//     },[]);

//      return (
//     <>
//         <div style={{ padding: '20px' }}>
//         <h1>Welcome</h1>
//         <p>joke</p>
//         {/* {joke ? (
//             <p><strong>Joke Before Code:</strong> {joke}</p>
//         ) : (
//             <p>Loading joke...</p>
//         )} */}
//         </div>
//     </>
//   );
// }
function Welcome() {
  const [joke, setJoke] = useState('');

  useEffect(() => {
    // Create an abort controller to clean up fetch if needed
    const controller = new AbortController();

    async function fetchJoke() {
      try {
        const res = await fetch('https://official-joke-api.appspot.com/jokes/random', {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error('Failed to fetch joke');
        }

        const data = await res.json();

        setJoke(`${data.setup} ${data.punchline}`);

      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Fetch error:', error);
        }
      }
    }

    fetchJoke();

    // Cleanup function — runs if component unmounts
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome</h1>
      {joke ? (
        <p><strong>Joke Before Code:</strong> {joke}</p>
      ) : (
        <p>Loading joke...</p>
      )}
    </div>
  );
}

export default Welcome;
