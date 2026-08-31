import java.util.ArrayList;
import java.util.List;

interface Observer {
    void update(String message);
}

class ParentDashboard implements Observer {
    public void update(String message) {
        System.out.println("Parent Dashboard: " + message);
    }
}

class RewardSystem implements Observer {
    public void update(String message) {
        System.out.println("Reward System: " + message);
    }
}

class StoryReader {
    private List<Observer> observers = new ArrayList<>();

    void addObserver(Observer observer) {
        observers.add(observer);
    }

    void storyCompleted(String storyName) {
        for (Observer observer : observers) {
            observer.update(storyName + " completed!");
        }
    }
}

public class ObserverDemo {
    public static void main(String[] args) {
        StoryReader reader = new StoryReader();

        reader.addObserver(new ParentDashboard());
        reader.addObserver(new RewardSystem());

        reader.storyCompleted("The Thirsty Crow");
    }
}
