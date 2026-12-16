import { useEffect, useState } from "react";

async function getGravatarUrl(email, size) {
    const normalizedEmail = email.trim().toLowerCase();
    const data = new TextEncoder().encode(normalizedEmail);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hash = Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
    return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon`;
}

export default function Gravatar({ email, size=32, className=''}) {
    const [url, setUrl] = useState('');

    useEffect(() => {
        getGravatarUrl(email, size * 2).then(setUrl);
    }, [email, size]);

    if(!url) return <span className={"`inline-block rounded-full bg-light ${className}`} style={{ width: size, height: size }"} />;
    return <img src={url} alt={email} width={size} height={size} className={`rounded-full ${className}`}/>
}