export default function Notice({message,error=false}){return message?<div className={`notice ${error?'notice-error':'notice-success'}`}>{message}</div>:null}
