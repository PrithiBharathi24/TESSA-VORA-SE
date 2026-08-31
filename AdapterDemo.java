interface StoryAudioPlayer {
    void playStory(String storyName);
}

class MP3Player {
    void playMP3(String fileName) {
        System.out.println("Playing story audio: " + fileName + ".mp3");
    }
}

class AudioAdapter implements StoryAudioPlayer {
    private MP3Player mp3Player = new MP3Player();

    public void playStory(String storyName) {
        mp3Player.playMP3(storyName);
    }
}

public class AdapterDemo {
    public static void main(String[] args) {
        StoryAudioPlayer player = new AudioAdapter();
        player.playStory("The Tortoise and the Hare");
    }
}
