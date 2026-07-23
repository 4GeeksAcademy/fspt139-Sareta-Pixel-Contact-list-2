export const initialStore=()=>{
  return{
    contacts : []
  }
}
// dispactch es el disparador, es un objeto con type y payload
export default function storeReducer(store, action = {}) {
  switch(action.type){
   case 'anadir_contacto':
    return {
      ...store, 
      contacts: action.payload
    }


    default:
      throw Error('Unknown action.');
  }    
}
