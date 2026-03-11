export const NOTES = [
  { name:"DO",  freq:261.63, emoji:"🔴", color:"#FF6B6B", staffPos:-1,   onLine:true,  solEs:"Do",  solPt:"Dó",  descEs:"¡La primera nota! Roja y redonda.",       descPt:"A primeira nota! Vermelha e redonda."     },
  { name:"RE",  freq:293.66, emoji:"🟠", color:"#FF9F43", staffPos:-0.5, onLine:false, solEs:"Re",  solPt:"Ré",  descEs:"¡La segunda nota! Naranja y alegre.",     descPt:"A segunda nota! Laranja e alegre."        },
  { name:"MI",  freq:329.63, emoji:"🟡", color:"#FECA57", staffPos:0,    onLine:true,  solEs:"Mi",  solPt:"Mi",  descEs:"¡La tercera nota! Amarilla y brillante.", descPt:"A terceira nota! Amarela e brilhante."    },
  { name:"FA",  freq:349.23, emoji:"🔵", color:"#48DBFB", staffPos:0.5,  onLine:false, solEs:"Fa",  solPt:"Fá",  descEs:"¡La cuarta nota! Azul como el cielo.",    descPt:"A quarta nota! Azul como o céu."          },
  { name:"SOL", freq:392.00, emoji:"🟢", color:"#1DD1A1", staffPos:1,    onLine:true,  solEs:"Sol", solPt:"Sol", descEs:"¡La quinta nota! Verde y natural.",       descPt:"A quinta nota! Verde e natural."          },
  { name:"LA",  freq:440.00, emoji:"🟣", color:"#A29BFE", staffPos:1.5,  onLine:false, solEs:"La",  solPt:"Lá",  descEs:"¡La sexta nota! Morada y mágica.",        descPt:"A sexta nota! Roxa e mágica."             },
  { name:"SI",  freq:493.88, emoji:"🩷", color:"#FF9FF3", staffPos:2,    onLine:true,  solEs:"Si",  solPt:"Si",  descEs:"¡La séptima nota! Rosa y especial.",      descPt:"A sétima nota! Rosa e especial."          },
];

export const INSTRUMENTS = [
  { id:"piano",   emoji:"🎹", label:"Piano",    type:"sine"     },
  { id:"xyloph",  emoji:"🎵", label:"Xilofone", type:"triangle" },
  { id:"guitar",  emoji:"🎸", label:"Guitarra", type:"sawtooth" },
  { id:"trumpet", emoji:"🎺", label:"Trompete", type:"square"   },
];