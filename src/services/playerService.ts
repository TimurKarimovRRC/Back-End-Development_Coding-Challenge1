export interface Player{
    id:number;
    name:string;
    wins:number;
    losses:number;
    totalScore:number;
}
export interface PlayerRatingResponse {
  id: number;
  name: string;
  rating: number;
  totalGames: number;
}

const players: Player[] = [
    {id:1, name: "ShadowStrike", wins:15, losses:5,totalScore: 20500},
    {id:2, name: "NoobMaster", wins:3, losses:13,totalScore: 4200},
    {id:3, name: "ProGamer99", wins:0, losses:0,totalScore: 0},
];




function round_to_two_decimal(value: number): number {
    return Number(value.toFixed(2));
}
//functions for get info about players
export function get_all_players(): { count: number; players: Player[] } {
  return { count: players.length, players: [...players] };
}

export function find_player_by_id(player_identifier: number): Player | undefined {
  return players.find((player) => player.id === player_identifier);
}

//Rating calculation function
export function getRating(player: Player) {
    let total = player.wins + player.losses;

    if (total == 0) {
        return { rating: 0, totalGames: 0 };
    }

    let performanceRating = (player.wins / total) * 100 + (player.totalScore / total);

    return {
        rating: round_to_two_decimal(performanceRating * 100) / 100,
        totalGames: total
    };
}