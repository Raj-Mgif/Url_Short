import {useState} from 'react';
import axios from 'axios';
export default function App(){
 const[url,setUrl]=useState('');
 const[short,setShort]=useState('');
 async function submit(){
  const r=await axios.post('http://localhost:5000/shorten',{url});
  setShort(r.data.shortUrl);
 }
 return(<div style={{padding:20}}>
 <h2>Simple URL Shortener</h2>
 <input value={url} onChange={e=>setUrl(e.target.value)} placeholder='Paste URL'/>
 <button onClick={submit}>Shorten</button>
 <p>{short}</p>
 </div>);
}
