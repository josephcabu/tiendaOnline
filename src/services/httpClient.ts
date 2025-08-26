const BASE = import.meta.env.VITE_API_BASE_URL as string;

async function sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function get<T>(path:string, { retries = 2 } = {}): Promise<T>{
    let lastError: unknown;
    for(let i=0; i<=retries; i++){
        try{
            const res = await fetch(`${BASE}${path}`, {
                headers: {
                    'Accept': 'application/json'
                }
            })
            if(!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
            return await res.json() as T;
        }catch(err){
            lastError = err; 
            if (i < retries) await sleep(300 * (i + 1));
        }
    }
    throw lastError;
}