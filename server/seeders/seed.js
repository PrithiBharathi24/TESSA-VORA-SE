const bcrypt = require('bcryptjs');
const {
  User,
  Child,
  Category,
  Lesson,
  LessonContent,
  Quiz,
  QuizQuestion,
  QuizOption,
  Story,
  Rhyme,
  Progress,
  Activity,
  Recommendation,
} = require('../models');

const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding TESSA VORA Database with realistic preschool data...');

    // 1. Seed Parent User
    const existingUser = await User.findOne({ where: { email: 'demo@tessavora.com' } });
    let parent;

    if (!existingUser) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Demo@12345', salt);

      parent = await User.create({
        name: 'Demo Parent',
        email: 'demo@tessavora.com',
        password: hashedPassword,
        role: 'parent',
      });
      console.log('  └─ Created Demo Parent User (demo@tessavora.com)');
    } else {
      parent = existingUser;
    }

    // 2. Seed Child Profile
    let child = await Child.findOne({ where: { parent_id: parent.id } });
    if (!child) {
      child = await Child.create({
        parent_id: parent.id,
        name: 'Tessa Demo',
        age: 4,
        preferred_language: 'bilingual',
        avatar: 'child_avatar_1.png',
        learning_level: 'beginner',
        streak_days: 7,
        total_xp: 350,
      });
      console.log('  └─ Created Demo Child Profile (Tessa Demo)');
    }

    // 3. Seed Categories
    const categoryCount = await Category.count();
    if (categoryCount === 0) {
      const categoriesData = [
        { id: 1, name: 'English Alphabet', description: 'Learn A to Z with fun pictures and sounds', icon: '🔤', color: '#6C5CE7', language: 'en' },
        { id: 2, name: 'Numbers & Counting', description: 'Master counting 1 to 20 with colorful objects', icon: '🔢', color: '#00CEC9', language: 'en' },
        { id: 3, name: 'Colors & Shapes', description: 'Discover bright colors and geometry shapes', icon: '🎨', color: '#FD79A8', language: 'en' },
        { id: 4, name: 'Animals & Birds', description: 'Meet jungle, farm, and aquatic animals', icon: '🦁', color: '#FF7675', language: 'en' },
        { id: 5, name: 'Fruits & Vegetables', description: 'Healthy fruits and yummy veggies', icon: '🍎', color: '#55E6C1', language: 'en' },
        { id: 6, name: 'Basic Tamil Words', description: 'தமிழ் எழுத்துக்கள் மற்றும் எளிய சொற்கள்', icon: '🇮🇳', color: '#E17055', language: 'ta' },
        { id: 7, name: 'Good Habits & Manners', description: 'Cleanliness, sharing, and kind words', icon: '🌟', color: '#FDCB6E', language: 'en' },
        { id: 8, name: 'Basic Science & Nature', description: 'Sun, moon, rain, and plant life', icon: '🌱', color: '#00B894', language: 'en' },
      ];
      await Category.bulkCreate(categoriesData);
      console.log('  └─ Seeded Categories');
    }

    // 4. Seed Lessons & LessonContents
    const lessonCount = await Lesson.count();
    if (lessonCount === 0) {
      const lessonsData = [
        { id: 1, category_id: 1, title: 'Alphabet A - Apple', description: 'Learn letter A, its sound, and words starting with A', level: 'beginner', language: 'en', icon: '🍎', duration_minutes: 5 },
        { id: 2, category_id: 1, title: 'Alphabet B - Ball', description: 'Learn letter B with bouncing ball activities', level: 'beginner', language: 'en', icon: '⚽', duration_minutes: 5 },
        { id: 3, category_id: 2, title: 'Counting 1 to 5', description: 'Count 5 shiny stars and apples', level: 'beginner', language: 'en', icon: '⭐', duration_minutes: 5 },
        { id: 4, category_id: 3, title: 'Primary Colors', description: 'Red, Blue, and Yellow around us', level: 'beginner', language: 'en', icon: '🎨', duration_minutes: 5 },
        { id: 5, category_id: 4, title: 'Farm Animals', description: 'Meet the Dog, Cat, Cow, and Sheep', level: 'beginner', language: 'en', icon: '🐮', duration_minutes: 5 },
        { id: 6, category_id: 6, title: 'தமிழ் உயிர் எழுத்துகள் (Part 1)', description: 'அ, ஆ, இ, ஈ கற்றல்', level: 'beginner', language: 'ta', icon: '🌺', duration_minutes: 6 },
        { id: 7, category_id: 7, title: 'Daily Good Habits', description: 'Brushing teeth and washing hands', level: 'beginner', language: 'en', icon: '🧼', duration_minutes: 5 },
        { id: 8, category_id: 8, title: 'Day and Night Sky', description: 'Sun ☀️ in the day and Stars 🌟 at night', level: 'beginner', language: 'en', icon: '🌙', duration_minutes: 5 },
      ];
      await Lesson.bulkCreate(lessonsData);

      // Lesson Contents
      const lessonContentsData = [
        // Lesson 1: Alphabet A
        {
          lesson_id: 1,
          step_number: 1,
          title: 'Letter A',
          text_content: 'This is the big letter A and small letter a. Say "Ah"!',
          image_url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
          interactive_question: 'Which word starts with letter A?',
          options: ['Apple 🍎', 'Cat 🐱', 'Ball ⚽'],
          correct_answer: 'Apple 🍎',
        },
        {
          lesson_id: 1,
          step_number: 2,
          title: 'A is for Apple',
          text_content: 'Apples are red, sweet, and crisp! 🍎',
          image_url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
          interactive_question: 'What color is the apple?',
          options: ['Red 🔴', 'Blue 🔵', 'Green 🟢'],
          correct_answer: 'Red 🔴',
        },
        // Lesson 3: Counting 1 to 5
        {
          lesson_id: 3,
          step_number: 1,
          title: 'Number 1 & 2',
          text_content: '1 Sun in the sky ☀️. 2 eyes to see 👁️👁️!',
          interactive_question: 'How many suns are in the sky?',
          options: ['1', '3', '5'],
          correct_answer: '1',
        },
      ];
      await LessonContent.bulkCreate(lessonContentsData);
      console.log('  └─ Seeded Lessons & Interactive Contents');
    }

    // 5. Seed Quizzes, Questions, Options
    const quizCount = await Quiz.count();
    if (quizCount === 0) {
      const quizzesData = [
        { id: 1, category_id: 1, title: 'Alphabet Challenge 🔤', description: 'Test your knowledge of A, B, C', difficulty: 'easy', language: 'en', icon: '🔤' },
        { id: 2, category_id: 2, title: 'Counting Quiz 🔢', description: 'Count the items and choose the right number', difficulty: 'easy', language: 'en', icon: '🔢' },
        { id: 3, category_id: 4, title: 'Animal Sounds Quiz 🐶', description: 'Match the animals with their sounds', difficulty: 'easy', language: 'en', icon: '🐶' },
        { id: 4, category_id: 6, title: 'தமிழ் வினாடி வினா 🌺', description: 'தமிழ் எழுத்துக்கள் வினாடி வினா', difficulty: 'easy', language: 'ta', icon: '🇮🇳' },
      ];
      await Quiz.bulkCreate(quizzesData);

      // Quiz 1 Questions & Options
      const q1 = await QuizQuestion.create({
        quiz_id: 1,
        question_text: 'What letter does 🍎 Apple start with?',
        question_type: 'multiple_choice',
      });
      await QuizOption.bulkCreate([
        { question_id: q1.id, option_text: 'Letter A', is_correct: true },
        { question_id: q1.id, option_text: 'Letter B', is_correct: false },
        { question_id: q1.id, option_text: 'Letter C', is_correct: false },
      ]);

      const q2 = await QuizQuestion.create({
        quiz_id: 1,
        question_text: 'What animal says Meow? 🐱',
        question_type: 'multiple_choice',
      });
      await QuizOption.bulkCreate([
        { question_id: q2.id, option_text: 'Dog 🐶', is_correct: false },
        { question_id: q2.id, option_text: 'Cat 🐱', is_correct: true },
        { question_id: q2.id, option_text: 'Cow 🐮', is_correct: false },
      ]);

      // Quiz 2 Questions
      const q3 = await QuizQuestion.create({
        quiz_id: 2,
        question_text: 'How many apples do you see? 🍎 🍎 🍎',
        question_type: 'multiple_choice',
      });
      await QuizOption.bulkCreate([
        { question_id: q3.id, option_text: '2', is_correct: false },
        { question_id: q3.id, option_text: '3', is_correct: true },
        { question_id: q3.id, option_text: '5', is_correct: false },
      ]);
      console.log('  └─ Seeded Quizzes & Questions');
    }

    // 6. Seed Stories
    const storyCount = await Story.count();
    if (storyCount === 0) {
      const storiesData = [
        {
          id: 1,
          title: 'The Thirsty Crow 🐦‍⬛',
          cover_image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400',
          content: 'Once upon a time, a clever crow was very thirsty. He found a pitcher with very little water at the bottom. He dropped small pebbles into the pitcher one by one. The water level rose to the top, and the crow drank happily!',
          category: 'Moral Stories',
          language: 'en',
          moral: 'Where there is a will, there is a way!',
        },
        {
          id: 2,
          title: 'The Tortoise and the Hare 🐢🐇',
          cover_image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=400',
          content: 'A speedy hare laughed at a slow tortoise. They decided to have a race! The hare ran fast and took a nap under a tree. The slow tortoise kept walking steadily without stopping and won the race!',
          category: 'Animal Stories',
          language: 'en',
          moral: 'Slow and steady wins the race!',
        },
        {
          id: 3,
          title: 'சிங்கமும் சுண்டெலியும் 🦁🐭',
          cover_image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400',
          content: 'ஒரு காட்டில் ஒரு பெரிய சிங்கம் தூங்கிக்கொண்டிருந்தது. ஒரு சிறிய சுண்டெலி அதன் மேல் விளையாடியது. சிங்கம் அதை பிடிக்க முயன்றது, ஆனால் எலி மன்னிப்பு கேட்டதால் விட்டுவிட்டது. பின்னர் ஒரு நாள் சிங்கம் வேடனின் வலையில் சிக்கியபோது, எலி வலையைக் கடித்து சிங்கத்தைக் காப்பாற்றியது!',
          category: 'Tamil Stories',
          language: 'ta',
          moral: 'யாருக்கும் உதவி செய்ய சிறியவர் பெரியவர் என்ற வேறுபாடு இல்லை!',
        },
      ];
      await Story.bulkCreate(storiesData);
      console.log('  └─ Seeded Stories');
    }

    // 7. Seed Rhymes
    const rhymeCount = await Rhyme.count();
    if (rhymeCount === 0) {
      const rhymesData = [
        { id: 1, title: 'Twinkle Twinkle Little Star', youtube_video_id: 'yCjJyiqpAuU', category: 'Nursery Rhymes', language: 'en', tags: 'star, night' },
        { id: 2, title: 'Johny Johny Yes Papa', youtube_video_id: 'F4tHL8reNCs', category: 'Nursery Rhymes', language: 'en', tags: 'papa, habits' },
        { id: 3, title: 'Wheels on the Bus', youtube_video_id: 'e_04ZrNroTo', category: 'Nursery Rhymes', language: 'en', tags: 'bus, travel' },
        { id: 4, title: 'Baa Baa Black Sheep', youtube_video_id: 'MR5XSOdjKXA', category: 'Nursery Rhymes', language: 'en', tags: 'sheep, farm' },
        { id: 5, title: 'Old MacDonald Had a Farm', youtube_video_id: '_6HzoUre3hM', category: 'Animal Songs', language: 'en', tags: 'animals, farm' },
        { id: 6, title: 'Phonics Song - ABC Alphabet', youtube_video_id: 'hq3yfQnllfQ', category: 'Alphabet Rhymes', language: 'en', tags: 'abc, phonics' },
        { id: 7, title: 'Kai Veesamma Kai Veesu (கை வீசம்மா கை வீசு)', youtube_video_id: 'q6v23X-zJbg', category: 'Tamil Rhymes', language: 'ta', tags: 'tamil, rhymes' },
        { id: 8, title: 'Nila Nila Odi Vaa (நிலா நிலா ஓடி வா)', youtube_video_id: '4xZ7K4P4zms', category: 'Tamil Rhymes', language: 'ta', tags: 'nila, moon' },
      ];
      await Rhyme.bulkCreate(rhymesData);
      console.log('  └─ Seeded Nursery Rhymes');
    }

    // 8. Seed Sample Progress & Activity
    const progressCount = await Progress.count();
    if (progressCount === 0 && child) {
      await Progress.create({
        child_id: child.id,
        lesson_id: 1,
        is_completed: true,
        score: 100,
        time_spent_seconds: 180,
      });

      await Activity.create({
        child_id: child.id,
        activity_type: 'lesson_completed',
        activity_name: 'Alphabet A - Apple',
        details: 'Completed Alphabet A with 100% score!',
      });
      console.log('  └─ Seeded Initial Progress & Activities');
    }

    console.log('✅ Database seeding finished successfully!');
  } catch (err) {
    console.error('❌ Seeding Error:', err.message);
  }
};

module.exports = { seedDatabase };
