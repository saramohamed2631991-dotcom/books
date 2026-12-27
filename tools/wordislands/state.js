'use strict';
const KEY='fatima-word-islands-v1';
var S={num:'ar',snd:1,coins:0,gems:0,isl:[0],items:{},lv:{},stat:{},seen:{},miss:{},chest:{},par:{ar:0,en:0},words:0,jumps:0,own:['h0','o0','a0','p0','v0'],look:{gender:'g',skin:1,hair:'h0',hc:0,out:'o0',oc:0,acc:'a0',pet:'p0',veh:'v0'},day:null,started:0,cert:[]};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S=Object.assign(S,o)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
