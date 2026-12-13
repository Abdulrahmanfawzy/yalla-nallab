
export async function addNewUser(){
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts" , {
            method: "POST",
        });
        const payload = await res.json();
        return payload;
    } catch (error) {
        console.log(error)
        // throw new Error(error)
    }
}