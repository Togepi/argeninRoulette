<script lang="ts">
    import { potions } from "$lib/Potion";
	import { onMount } from "svelte";
    import { score, generation, augmente ,plantUp,poisoneUp}   from "./potionStore.svelte";

    

     let {potionNom = 'Nom de potion', myType = "potion", lvl} = $props()  
     let pirou = $derived(score.actual / (myType === "potion" ? 1 : 1))
     let percentageScore = $derived(score.actual /lvl * 100)
     let arrondi = $derived(percentageScore.toFixed(1))

     let typeAug = myType === "potion" ? plantUp.planteUp : poisoneUp.poisoneUp;
        let minutes = $derived( ((lvl -score.actual)/(augmente.aug *  typeAug)) / 60 / 60 )

    
  
     let unitMinute = $derived( minutes % 60 ) ;
     let heures = $derived( (minutes - unitMinute) / 60)
      let arrondiMinutes = $derived(unitMinute.toFixed(0))

      let arrondiScore =  $derived((score.actual).toFixed(1))

      
    setInterval(() => score.actual += augmente.aug *  typeAug, 1000 )
   
    
  
    
</script>

<div class="border {arrondiScore < lvl ? '' : 'opacity-50'}  m-8 bg-slate-600/50 text-white overflow-hidden font-tech uppercase relative mx-auto flex justify-between p-2 py-3  max-w-7xl">
    <h3 class="relative z-20">{potionNom}</h3>
    <div class="flex absolute mx-auto w-full text-center items-center justify-center  z-10  ">{arrondiScore < lvl ? arrondiScore : lvl } / {lvl} xp</div>
    {#if arrondiScore < lvl}
    <div class="flex gap-12"><p>{heures === 0 ? '' : heures + ' h'}  {arrondiMinutes} m </p>
    <p>{arrondi}%</p></div>
    {:else} <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
</svg>

     {/if}
    <div style="width : {percentageScore}%" class="absolute h-full opacity-50  top-0 left-0  {arrondiScore < lvl ? 'bg-cyan-500' : 'bg-green-500'}"></div></div>
