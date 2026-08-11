import { definePinia } from "pinia";
import {ref} from 'vue';
export const definePiniaDemo =  definePinia('counter',()=>{
    const counter = ref(0);
    const addCounter = ()=>{
        counter++;
    }
    return{counter}
});