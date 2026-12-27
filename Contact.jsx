import {useState} from 'react';import {prices,instruments,levels,brand} from './data';import {Head} from './ui'
const F=({label,name,type='text',options,area,optional,min})=><label className="block text-sm font-medium">{label}{optional&&' (optional)'}
{options?<select name={name} required defaultValue=""><option value="" disabled>Select</option>{options.map(o=><option key={o}>{o}</option>)}</select>:area?<textarea name={name} rows="3" required={!optional}/>:<input name={name} type={type} min={min} required={!optional} {...(type==='tel'?{pattern:'[0-9+ ()]{8,}',title:'At least 8 digits'}:type==='text'?{pattern:'.*\\S.*'}:{})}/>}</label>
const Person=()=><><F label="Parent or student name" name="name"/><F label="Email" name="email" type="email"/><F label="Phone" name="phone" type="tel"/></>
const submit=fn=>e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)))}
function Booking(){
const [step,setStep]=useState(0),[b,setB]=useState({}),set=o=>setB({...b,...o})
const d=new Date();d.setDate(d.getDate()+1);const min=d.toLocaleDateString('en-CA')
const sunday=b.date&&new Date(b.date+'T12:00').getDay()===0
const summary=<dl className="my-5">{[['Lesson',b.mins+' minutes, $'+b.price+' (illustrative)'],['Date',b.date],['Time',b.time],['Name',b.name],['Email',b.email],['Phone',b.phone]].map(([k,v])=><div key={k} className="flex gap-4 border-b border-grey py-2"><dt className="w-20 font-medium">{k}</dt><dd className="break-all">{v}</dd></div>)}</dl>
const pick=on=>'btn '+(on?'':'alt')
return <div className="bg-white p-6 md:p-8 border-t-2 border-gold self-start"><h2>Book a lesson (demo)</h2><p className="text-sm mb-5">Mock availability. Nothing is sent, confirmed or added to a calendar.</p>
{step===0&&<div className="space-y-5"><p>1. Lesson length</p><div className="flex flex-wrap gap-2">{prices.map(([m,p])=><button key={m} aria-pressed={b.mins===m} className={pick(b.mins===m)} onClick={()=>set({mins:m,price:p})}>{m} min, ${p}</button>)}</div>
<label className="block">2. Date<input type="date" min={min} value={b.date||''} onChange={e=>set({date:e.target.value,time:''})}/></label>
{b.date&&(sunday||b.date<min?<p role="alert">No times that day. Choose a future date from Monday to Saturday.</p>:<div><p className="mb-2">3. Time</p><div className="flex flex-wrap gap-2">{['10:00 am','11:30 am','3:30 pm','4:30 pm','6:00 pm'].map(t=><button key={t} aria-pressed={b.time===t} className={pick(b.time===t)} onClick={()=>set({time:t})}>{t}</button>)}</div></div>)}
<button className="btn disabled:opacity-40" disabled={!(b.mins&&b.time)} onClick={()=>setStep(1)}>Continue to your details</button></div>}
{step===1&&<form className="space-y-4" onSubmit={submit(v=>{set(v);setStep(2)})}><F label="Parent or student name" name="name"/><F label="Email" name="email" type="email"/><F label="Phone" name="phone" type="tel"/><button type="button" className="btn alt mr-2" onClick={()=>setStep(0)}>Back</button><button className="btn">Review booking</button></form>}
{step===2&&<>{summary}<button className="btn alt mr-2" onClick={()=>setStep(0)}>Change</button><button className="btn" onClick={()=>setStep(3)}>Confirm demo booking</button></>}
{step===3&&<div role="status"><h3>Demo booking complete</h3><p>This is not a real booking.</p>{summary}<button className="btn" onClick={()=>{setB({});setStep(0)}}>Start again</button></div>}</div>}
export default function Contact(){
const [sent,setSent]=useState(false)
return <><Head title="Contact and bookings" text={brand.email+', '+brand.phone+' (placeholders)'}/><div className="wrap sec grid lg:grid-cols-2 gap-14">
<Booking/><section><h2>Not ready to book? Ask us</h2>{sent?<div role="status"><p className="mb-4">Thanks. The form works, but this is a demo so nothing was sent to the studio.</p><button className="btn" onClick={()=>setSent(false)}>New enquiry</button></div>:<form className="grid sm:grid-cols-2 gap-x-4 gap-y-5 [&>:first-child]:col-span-full [&>:nth-last-child(-n+2)]:col-span-full" onSubmit={submit(()=>setSent(true))}><Person/><F label="Student age range" name="age" options={['Under 8','8–12','13–17','Adult']}/><F label="Instrument" name="instrument" options={instruments}/><F label="Experience" name="level" options={levels}/><F label="Lesson duration" name="duration" options={prices.map(p=>p[0]+' minutes')}/><F label="Preferred suburb or location" name="suburb"/><F label="Preferred days and times" name="times"/><F label="Additional information" name="notes" area optional/><button className="btn">Send demo enquiry</button></form>}</section></div></>}
