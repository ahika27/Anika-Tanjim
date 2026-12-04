const API_URL="https://jsonplaceholder.typicode.com/todos?_limit=10"
export async function fetchTasks()
{
    try{
        const response=await fetch(API_URL);
        if(!response.ok){
            throw new Error("Failed to load tasks.Please try again.");
        }
        const data = await response.json();
        return data;
    } catch(error){
    throw new Error(
        error.message||"Something went wrong while loading tasks"
    );
  }
}
