import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import packageRoutes from './routes/packageRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import Package from './models/Package.js';

dotenv.config();

const app = express();

// Connect to Database (async, sets global.USE_MOCK_DB if MongoDB unavailable)
await connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/packages', packageRoutes);
app.use('/api/bookings', bookingRoutes);

// Root Endpoint
app.get('/', (req, res) => {
  res.send('Radha Rani Tour & Travels API is running...');
});

// Database Seeding Logic for Sample Packages
const seedSamplePackages = async () => {
  try {
    const count = await Package.countDocuments();
    if (count === 0) {
      console.log('No packages found in Database. Seeding sample packages...');
      const samplePackages = [
        {
          title: 'Divine Braj Bhoomi Tour (Mathura, Vrindavan & Barsana)',
          description: 'Experience the ultimate spiritual journey through the holy land of Lord Krishna and Shri Radha Rani. Visit Prem Mandir, Bankey Bihari, Krishna Janmabhoomi, Barsana (Radha Rani Temple), and participate in Yamuna Aarti.',
          price: 5499,
          duration: '3 Days / 2 Nights',
          category: 'Spiritual',
          images: ['https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80'],
          featured: true,
          inclusions: ['AC Cab (Dzire/Ertiga) for all days', '2 Nights 3-Star Hotel Stay in Vrindavan', 'Daily Breakfast & Dinner', 'Local Guide for Temple Tours', 'VIP Entry Tickets for select temples'],
          exclusions: ['Lunch and personal snacks', 'Camera and entrance tickets for historic sites', 'Boat ride fees at Yamuna river'],
          itinerary: [
            { day: 1, title: 'Arrival & Mathura Local Sightseeing', activities: 'Arrive in Mathura, check in at the hotel. Visit Krishna Janmabhoomi (birthplace of Lord Krishna), Dwarkadhish Temple, and experience the evening Yamuna Aarti at Vishram Ghat.' },
            { day: 2, title: 'Vrindavan Temples & Prem Mandir Laser Show', activities: 'Early morning parikrama or visit to Bankey Bihari Temple, Nidhivan (sacred forest), and ISKCON Temple. In the evening, witness the spectacular light and sound laser show at Prem Mandir.' },
            { day: 3, title: 'Govardhan Parikrama & Barsana Darshan', activities: 'Visit Govardhan Hill and Radha Kund. Proceed to Barsana to seek blessings at the beautiful Radha Rani Palace Temple. Depart back in the evening.' }
          ]
        },
        {
          title: 'Taj Mahal & Royal Agra Heritage',
          description: 'A magical short trip to explore Agra, one of the seven wonders of the world—the Taj Mahal—along with Agra Fort and the abandoned palace city of Fatehpur Sikri.',
          price: 3999,
          duration: '2 Days / 1 Night',
          category: 'Heritage',
          images: ['https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80'],
          featured: true,
          inclusions: ['AC Cab from Delhi/NCR', '1 Night Luxury Hotel Stay in Agra', 'English-speaking Tour Guide', 'Mineral Water bottle and snacks', 'Hotel Breakfast'],
          exclusions: ['Monument entrance fees', 'Lunch and Dinner', 'Tips and personal shopping'],
          itinerary: [
            { day: 1, title: 'Sunrise Taj Mahal & Agra Fort', activities: 'Depart from Delhi early morning. Experience the mesmerizing sunrise view of the Taj Mahal. Later, visit Agra Fort and learn about Mughal history.' },
            { day: 2, title: 'Fatehpur Sikri & Buland Darwaza', activities: 'Drive to the majestic red sandstone town of Fatehpur Sikri. Visit Buland Darwaza and Salim Chishti tomb. Return to Delhi/NCR in the evening.' }
          ]
        },
        {
          title: 'Royal Rajasthan Forts & Lakes (Jaipur-Udaipur)',
          description: 'Dive deep into India\'s rich history. Explore majestic hill forts, royal palaces, tranquil lakes, and vibrant colorful markets of Jaipur and Udaipur.',
          price: 13999,
          duration: '6 Days / 5 Nights',
          category: 'Heritage',
          images: ['https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80'],
          featured: true,
          inclusions: ['Private AC Sedan (Sedan/SUV)', '3-Star Heritage Hotel Stay', 'Breakfast every day', 'Camel Safari in desert', 'Folk Dance & Dinner show'],
          exclusions: ['Lunch and major monument tickets', 'Boat ride at Lake Pichola', 'Flight/Train tickets to Rajasthan'],
          itinerary: [
            { day: 1, title: 'Welcome to the Pink City (Jaipur)', activities: 'Pick up from Jaipur airport/station. Check in at hotel. Spend the evening exploring Hawa Mahal and Johari Bazar.' },
            { day: 2, title: 'Jaipur Forts Tour', activities: 'Visit Amber Fort with optional elephant ride. Visit Jaigarh and Nahargarh Forts for stunning panoramic views of the city.' },
            { day: 3, title: 'Jaipur to Udaipur (The City of Lakes)', activities: 'Travel to Udaipur by road. Check-in. Take a peaceful evening walk by Lake Pichola.' },
            { day: 4, title: 'Udaipur City Palace & Lake Cruise', activities: 'Explore the grand City Palace complex, Jagdish Temple, and Saheliyon-ki-Bari. Enjoy a boat ride cruise at sunset.' },
            { day: 5, title: 'Day Trip to Kumbhalgarh & Haldighati', activities: 'Visit Kumbhalgarh Fort, possessing the second longest continuous wall in the world. Stop by the historic Haldighati battleground.' },
            { day: 6, title: 'Departure', activities: 'Final checkout and drop off at Udaipur airport/station.' }
          ]
        },
        {
          title: 'Char Dham Yatra Sacred Pilgrimage',
          description: 'A deeply sacred Himalayan pilgrimage journey to the four holy shrines of India: Yamunotri, Gangotri, Kedarnath, and Badrinath. Feel the intense spiritual power of nature.',
          price: 32499,
          duration: '11 Days / 10 Nights',
          category: 'Spiritual',
          images: ['https://images.unsplash.com/photo-1626621340035-b07b22a507d3?auto=format&fit=crop&w=800&q=80'],
          featured: false,
          inclusions: ['AC Coach transportation from Haridwar', '10 Nights Deluxe Guest House Accommodation', 'All Vegetarian Meals (Breakfast, Lunch, Dinner)', 'First Aid & Oxygen Cylinder in coach', 'Yatra Registration & Tour Guide'],
          exclusions: ['Pony / Helicopter charges for Kedarnath', 'VIP temple entry tickets', 'Aarti donation fees'],
          itinerary: [
            { day: 1, title: 'Haridwar to Barkot', activities: 'Drive to Barkot via Dehradun and Mussoorie. Check-in and rest for the trek tomorrow.' },
            { day: 2, title: 'Yamunotri Dham Darshan', activities: 'Trek 6 km each way to Yamunotri Temple. Take a holy dip in Surya Kund and offer prayers. Return to Barkot.' },
            { day: 3, title: 'Barkot to Uttarkashi', activities: 'Drive to Uttarkashi along the Bhagirathi river. Visit the ancient Vishwanath Temple.' },
            { day: 4, title: 'Gangotri Dham Darshan', activities: 'Drive to Gangotri, offer prayers at the Ganges birthplace, and appreciate the gorgeous Himalayan views. Return to Uttarkashi.' },
            { day: 5, title: 'Uttarkashi to Guptkashi', activities: 'Drive to Guptkashi. Get medical checkups done for the high altitude Kedarnath trek.' },
            { day: 6, title: 'Guptkashi to Kedarnath Trek', activities: 'Drive to Sonprayag, then trek 16 km up to the divine shrine of Lord Shiva (Kedarnath). Stay overnight in guest house.' },
            { day: 7, title: 'Kedarnath Darshan & Return to Guptkashi', activities: 'Attend early morning Abhishek to Kedarnath. Trek down back to Sonprayag and drive back to Guptkashi.' },
            { day: 8, title: 'Guptkashi to Badrinath Dham', activities: 'Drive to Badrinath via Joshimath. Visit the colorful Badrinath temple and attend evening Aarti.' },
            { day: 9, title: 'Mana Village & Drive to Rudraprayag', activities: 'Visit Mana (the last Indian village near Tibet border), Vyas Gufa, and Saraswati River origin. Drive to Rudraprayag.' },
            { day: 10, title: 'Rudraprayag to Haridwar', activities: 'Drive back to Haridwar visiting Devprayag (confluence of Alaknanda & Bhagirathi). Attend evening Ganga Aarti at Har Ki Pauri.' },
            { day: 11, title: 'Departure', activities: 'Morning breakfast and checkout. Drop off at Haridwar station.' }
          ]
        }
      ];

      await Package.insertMany(samplePackages);
      console.log('Sample travel packages seeded successfully!');
    }
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
  }
};

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  // Run seeder
  await seedSamplePackages();
});
