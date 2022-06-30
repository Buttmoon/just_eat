var _IO:any;
export const
    useIO = ()=>({
        set:(IO:any)=>{
            _IO = IO
        },
        get:()=>_IO
    })