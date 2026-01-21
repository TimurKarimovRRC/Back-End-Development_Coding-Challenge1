export interface Player{
    id:number;
    name:string;
    wins:number;
    losses:number;
    totalScore:number;
}

const player: Player[] = [
    {id:1, name: "ShadowStrike", wins:15, losses:5,totalScore: 20500},
    {id:2, name: "NoobMaster", wins:3, losses:13,totalScore: 4200},
    {id:3, name: "ProGamer99", wins:0, losses:0,totalScore: 0},
];

