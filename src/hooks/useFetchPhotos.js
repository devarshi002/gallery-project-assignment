import { useState, useEffect } from "react";

export function useFecthPhotos() {
    const [photos, setPhotos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        fetch('https://picsum.photos/v2/list?timit=30')
        .then((res)=>{
            if(!res.ok) throw new Error('failed to fetch photos')
            return res.json()
        })
        .then((data)=>{
            setPhotos(data)
            setLoading(false)
        })
        .catch((err)=>{
            setError(err.message)
            setLoading(false)
        })
    },[])

    return {photos, loading, error}
}