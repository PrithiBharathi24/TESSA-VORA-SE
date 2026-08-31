-- TESSA VORA Seed SQL Script
USE `tessa_vora`;

-- 1. Insert Demo Parent (password: Demo@12345 bcrypt hashed)
INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES
(1, 'Demo Parent', 'demo@tessavora.com', '$2a$10$e.wP0OvhN83yVwA7pEwJveW9z74JvLwLqJtA3XgY8YwLqJtA3XgY8', 'parent');

-- 2. Insert Demo Child
INSERT INTO `children` (`id`, `parent_id`, `name`, `age`, `preferred_language`, `learning_level`, `streak_days`, `total_xp`) VALUES
(1, 1, 'Tessa Demo', 4, 'bilingual', 'beginner', 7, 350);

-- 3. Insert Categories
INSERT INTO `categories` (`id`, `name`, `description`, `icon`, `color`, `language`) VALUES
(1, 'English Alphabet', 'Learn A to Z with fun pictures and sounds', '🔤', '#6C5CE7', 'en'),
(2, 'Numbers & Counting', 'Master counting 1 to 20 with colorful objects', '🔢', '#00CEC9', 'en'),
(3, 'Colors & Shapes', 'Discover bright colors and geometry shapes', '🎨', '#FD79A8', 'en'),
(4, 'Animals & Birds', 'Meet jungle, farm, and aquatic animals', '🦁', '#FF7675', 'en'),
(5, 'Fruits & Vegetables', 'Healthy fruits and yummy veggies', '🍎', '#55E6C1', 'en'),
(6, 'Basic Tamil Words', 'தமிழ் எழுத்துக்கள் மற்றும் எளிய சொற்கள்', '🌺', '#E17055', 'ta'),
(7, 'Good Habits & Manners', 'Cleanliness, sharing, and kind words', '🌟', '#FDCB6E', 'en'),
(8, 'Basic Science & Nature', 'Sun, moon, rain, and plant life', '🌱', '#00B894', 'en');

-- 4. Insert Nursery Rhymes
INSERT INTO `rhymes` (`id`, `title`, `youtube_video_id`, `thumbnail`, `category`, `language`, `tags`) VALUES
(1, 'Twinkle Twinkle Little Star', 'yCjJyiqpAuU', 'https://img.youtube.com/vi/yCjJyiqpAuU/hqdefault.jpg', 'Nursery Rhymes', 'en', 'star, night'),
(2, 'Johny Johny Yes Papa', 'F4tHL8reNCs', 'https://img.youtube.com/vi/F4tHL8reNCs/hqdefault.jpg', 'Nursery Rhymes', 'en', 'papa, habits'),
(3, 'Wheels on the Bus', 'e_04ZrNroTo', 'https://img.youtube.com/vi/e_04ZrNroTo/hqdefault.jpg', 'Nursery Rhymes', 'en', 'bus, travel'),
(4, 'Baa Baa Black Sheep', 'MR5XSOdjKXA', 'https://img.youtube.com/vi/MR5XSOdjKXA/hqdefault.jpg', 'Nursery Rhymes', 'en', 'sheep, farm'),
(5, 'Kai Veesamma Kai Veesu (கை வீசம்மா)', 'q6v23X-zJbg', 'https://img.youtube.com/vi/q6v23X-zJbg/hqdefault.jpg', 'Tamil Rhymes', 'ta', 'tamil, school');

-- 5. Insert Stories
INSERT INTO `stories` (`id`, `title`, `cover_image`, `content`, `category`, `language`, `moral`) VALUES
(1, 'The Thirsty Crow 🐦‍⬛', 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400', 'Once upon a time, a clever crow was very thirsty. He found a pitcher with very little water at the bottom. He dropped small pebbles into the pitcher one by one. The water level rose to the top, and the crow drank happily!', 'Moral Stories', 'en', 'Where there is a will, there is a way!'),
(2, 'The Tortoise and the Hare 🐢🐇', 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=400', 'A speedy hare laughed at a slow tortoise. They decided to have a race! The hare ran fast and took a nap under a tree. The slow tortoise kept walking steadily without stopping and won the race!', 'Animal Stories', 'en', 'Slow and steady wins the race!');
