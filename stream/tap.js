// A new processor is attached to each answer. Only microphone samples are sent.
class SpeechTap extends AudioWorkletProcessor {
 constructor(){
  super();
  this.frame=new Float32Array(640);
  this.used=0
 }
 process(inputs){
  const samples=inputs[0]?.[0];
  if(samples)for(let i=0;i<samples.length;i++){
   this.frame[this.used++]=samples[i];
   if(this.used===this.frame.length){
    this.port.postMessage(this.frame,[this.frame.buffer]);
    this.frame=new Float32Array(640);
    this.used=0
   }
  }
  // The output is always silent to avoid microphone feedback.
  return true
 }
}
registerProcessor('speech-tap',SpeechTap);
