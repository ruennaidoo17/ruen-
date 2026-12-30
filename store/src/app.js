// Runs before the game: brings the saved career back, and gives the game a way to buzz the phone
import {Capacitor} from '@capacitor/core';
import {Haptics,ImpactStyle,NotificationType} from '@capacitor/haptics';
import {Preferences} from '@capacitor/preferences';
import {App} from '@capacitor/app';
const KEY='quarter-past-midnight-1',native=Capacitor.isNativePlatform();
if(native){
 // iOS may clear a web view's own storage, so the career is mirrored into the app's settings
 try{const{value}=await Preferences.get({key:KEY});if(value)localStorage.setItem(KEY,value)}catch{}
 window.qpmSave=v=>{Preferences.set({key:KEY,value:v}).catch(()=>{})};
 window.qpmErase=()=>Preferences.remove({key:KEY}).catch(()=>{});
 const hit=style=>()=>Haptics.impact({style}),note=type=>()=>Haptics.notification({type});
 const feel={shift:hit(ImpactStyle.Medium),perfect:note(NotificationType.Success),cover:hit(ImpactStyle.Light),beep:hit(ImpactStyle.Light),go:hit(ImpactStyle.Heavy),purge:hit(ImpactStyle.Heavy),near:hit(ImpactStyle.Light),crash:note(NotificationType.Error),blow:note(NotificationType.Warning),win:note(NotificationType.Success)};
 window.qpmFeel=n=>{feel[n]?.().catch(()=>{})};
 App.addListener('backButton',()=>dispatchEvent(new KeyboardEvent('keydown',{code:'Escape'})));
}
await import('./game.gen.js');
