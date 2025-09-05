<script lang="ts">
    import {potions} from '$lib/Potion'
    import Potion from "./potion.svelte";
    import { score, generation, augmente, plantUp, poisoneUp } from "./potionStore.svelte";

    let potionsArr = $state([])

    async function roll() {

        const response = await fetch("api/getPotion");
        potionsArr  =  await response.json()

        console.log(potionsArr)
        
    }
    
   let startProduction = () => {
    augmente.aug += 1
   }
   let produceCOnnaissance = () => {
     score.actual += generation.up 
   }
     let augPlante = () => {
    plantUp.planteUp += 0.01    
   }
   let augPoison = () => {
     poisoneUp.poisoneUp += 0.01
   }
    
</script>
<main class="bg-[url(bg_labo.png)] minh-screen text-white py-12">
    
    

{#each potions as potion}
<Potion potionNom={potion.nom} lvl={potion.lvl} myType={potion.type} />
{/each}
<section class="flex max-w-7xl justify-between mx-auto  font-tech ">
        <article><button onclick={()=> produceCOnnaissance()} class="p-8 active:scale-95  bg-sky-200/50  border pt-24  flex items-center justify-center cursor-pointer  hover:brightness-95
             
            
            ">{generation.up}<br>PRODUIRE UNE RECHERCHE <br> Coûte 100 Unités</button></article>

    <article><button onclick={()=> startProduction()} class="p-8 active:scale-95  border pt-24  flex items-center justify-center bg-sky-200/50 cursor-pointer hover:brightness-95
       
        
        ">{augmente.aug}<br>GÉNÈRE DES RECHERCHES <br> Coûte 1 Métal</button></article>

    <article><button onclick={()=> augPlante()} class="p-8 active:scale-95  border pt-24  flex items-center justify-center bg-sky-200/50 cursor-pointer hover:brightness-95
         
        
        ">  {plantUp.planteUp}<br>AUGMENTE LES POISONS <br> Coûte 1 Plastique</button></article>
    <article><button onclick={()=> augPoison()} class="p-8 active:scale-95  border pt-24  flex items-center justify-center bg-sky-200/50 cursor-pointer hover:brightness-95
       
        
        "> {poisoneUp.poisoneUp}<br>AUGMENTE LES POTIONS <br> Coûte 1 chimique</button></article>
</section>

</main>

