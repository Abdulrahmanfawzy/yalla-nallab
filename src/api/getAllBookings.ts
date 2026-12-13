
export async function getAllBookings(): Promise<>{
    try {
        const res = await fetch(`https://dummyjson.com/products` , {
            method: "GET",
            // next: {revalidate: 300}
        });
        const payload = await res.json();
        return payload;
    } catch (error) {
        console.log(error)
        // throw new Error(error)
    }
}