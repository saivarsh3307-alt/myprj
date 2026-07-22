import java.util.*;

// -----------------------------------------------------
// PLAYER CLASS
// -----------------------------------------------------
class Player {
    private String name;
    private String color;
    private int position;

    public Player(String name, String color) {
        this.name = name;
        this.color = color;
        this.position = 0;
    }

    public String getName() { return name; }
    public String getColor() { return color; }
    public int getPosition() { return position; }

    public void setPosition(int pos) {
        this.position = pos;
    }
}


// -----------------------------------------------------
// BOARD CLASS (Snakes + Ladders)
// -----------------------------------------------------
class Board {

    public int checkPosition(int pos) {

        switch (pos) {
            // ---- LADDERS ----
            case 4: return 14;
            case 9: return 31;
            case 20: return 38;
            case 28: return 84;

            // ---- SNAKES ----
            case 17: return 7;
            case 54: return 34;
            case 62: return 19;
            case 98: return 79;
        }
        return pos;
    }
}


// -----------------------------------------------------
// GAME CLASS (Engine + Exception Handling)
// -----------------------------------------------------
class Game {
    private Player[] players;
    private Board board;
    private Random rand;
    private Scanner sc;

    public Game() {
        sc = new Scanner(System.in);
        rand = new Random();
        board = new Board();
    }

    // -------------------------------------
    // INPUT HANDLING WITH EXCEPTIONS
    // -------------------------------------
    public int safeIntInput(String msg) {
        while (true) {
            try {
                System.out.print(msg);
                return Integer.parseInt(sc.nextLine());
            } catch (NumberFormatException e) {
                System.out.println("❌ Invalid number! Enter again.");
            }
        }
    }

    // -------------------------------------
    // PLAYER SETUP
    // -------------------------------------
    public void setupPlayers() {

        int count;
        while (true) {
            count = safeIntInput("How many players? (2 or 3): ");

            if (count == 2 || count == 3) break;
            else System.out.println("❌ Only 2 or 3 players allowed!");
        }

        players = new Player[count];

        String[] colors2 = {"Blue", "Red"};
        String[] colors3 = {"Blue", "Red", "Yellow"};

        for (int i = 0; i < count; i++) {
            System.out.print("Enter Player " + (i + 1) + " Name: ");
            String name = sc.nextLine();

            // Assign colors automatically
            String color = (count == 2) ? colors2[i] : colors3[i];

            players[i] = new Player(name, color);

            System.out.println("✔ " + name + " is assigned color: " + color);
        }
    }

    // -------------------------------------
    // MAIN GAME LOOP
    // -------------------------------------
    public void startGame() {

        System.out.println("\n🎮 GAME STARTED — Reach 100 to win!\n");

        boolean win = false;

        while (!win) {

            for (Player p : players) {

                System.out.println(p.getName() + ", press ENTER to roll dice...");
                sc.nextLine();

                int dice = rand.nextInt(6) + 1;  // 1–6 dice
                System.out.println("🎲 " + p.getName() + " rolled: " + dice);

                int newPos = p.getPosition() + dice;

                // Board checks snake/ladder
                newPos = board.checkPosition(newPos);

                // Prevent position > 100
                if (newPos > 100) newPos = p.getPosition();

                p.setPosition(newPos);

                System.out.println("➡ " + p.getName() + " moved to: " + newPos);

                // WIN CHECK
                if (newPos == 100) {
                    System.out.println("\n🏆 WINNER: " + p.getName() + " 🏆");
                    win = true;
                    break;
                }
            }
        }
    }
}


// -----------------------------------------------------
// MAIN CLASS
// -----------------------------------------------------
public class LudoOOP {
    public static void main(String[] args) {

        try {
            Game game = new Game();
            game.setupPlayers();
            game.startGame();
        }
        catch (Exception e) {
            System.out.println("Unexpected error occurred: " + e.getMessage());
        }

        System.out.println("\n🎉 Game Over!");
    }
}
