const Listing = require('../models/Listing');

const getListings = async (req, res) => {
  try {
    const { category, condition, location, q } = req.query;
    let query = { status: 'available' };
    
    if (category) query.category = category;
    if (condition) query.condition = condition;
    if (location) query.location = { $regex: location, $options: 'i' };
    if (q) {
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }
    
    const listings = await Listing.find(query).populate('sellerId', 'name campus city profilePicture rating totalReviews').sort({ createdAt: -1 });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('sellerId', 'name campus city profilePicture rating totalReviews');
    if (listing) {
      res.json(listing);
    } else {
      res.status(404).json({ message: 'Listing not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createListing = async (req, res) => {
  try {
    const { title, description, price, category, condition, location } = req.body;

    if (!title || !price) {
      return res.status(400).json({ message: 'Title and price are required' });
    }

    // req.files comes from safeArray — will be [] if Cloudinary failed or no files uploaded
    const images = req.files ? req.files.map(file => file.path) : [];

    const listing = new Listing({
      title,
      description,
      price: Number(price),
      category: category || 'other',
      condition: condition || 'good',
      location: location || '',
      images,
      sellerId: req.user.id
    });

    const createdListing = await listing.save();
    res.status(201).json(createdListing);
  } catch (error) {
    console.error('createListing error:', error.message, error.stack);
    res.status(500).json({ message: error.message || 'Server error creating listing' });
  }
};

const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    // Check user
    if (listing.sellerId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const { title, description, price, category, status, condition, location } = req.body;
    
    listing.title = title || listing.title;
    listing.description = description || listing.description;
    listing.price = price || listing.price;
    listing.category = category || listing.category;
    listing.status = status || listing.status;
    listing.condition = condition || listing.condition;
    listing.location = location || listing.location;

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => file.path);
      listing.images = [...listing.images, ...newImages];
    }

    const updatedListing = await listing.save();
    res.json(updatedListing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    if (listing.sellerId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await listing.deleteOne();
    res.json({ message: 'Listing removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getListings, getListingById, createListing, updateListing, deleteListing };
