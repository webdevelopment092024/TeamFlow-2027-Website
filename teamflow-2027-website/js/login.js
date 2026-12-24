import {supabase,configured} from './supabase.js';
const form=document.querySelector('#login-form'), msg=document.querySelector('#login-message');
form.addEventListener('submit',async e=>{e.preventDefault();msg.textContent='';if(!configured){msg.textContent='Please configure Supabase first. Open setup.html for instructions.';return;}const {error}=await supabase.auth.signInWithPassword({email:document.querySelector('#email').value.trim(),password:document.querySelector('#password').value});if(error){msg.textContent=error.message;return;}location.href='dashboard.html';});
