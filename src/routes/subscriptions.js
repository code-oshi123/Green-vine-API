const express = require('express');
const router = express.Router();
const { readData, writeData, generateId } = require('../utils/fileHandler');
const { validateSubscription } = require('../middleware/validator');

router.get('/', async (req, res, next) => {
  try {
    const data = await readData('subscriptions.json');
    const { plan } = req.query;

    let subscriptions = data.subscriptions;

    if (plan) {
      subscriptions = subscriptions.filter(
        s => s.plan.toLowerCase() === plan.toLowerCase()
      );
    }

    res.status(200).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const data = await readData('subscriptions.json');
    const subscription = data.subscriptions.find(s => s.id === req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: `Subscription with ID ${req.params.id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: subscription
    });
  } catch (error) {
    next(error);
  }
});

router.post('/', validateSubscription, async (req, res, next) => {
  try {
    const data = await readData('subscriptions.json');
    const { name, email, plan } = req.body;

    const duplicate = data.subscriptions.find(
      s => s.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicate) {
      return res.status(400).json({
        success: false,
        message: 'A subscription with this email already exists',
        existingSubscription: {
          id: duplicate.id,
          name: duplicate.name,
          plan: duplicate.plan
        }
      });
    }

    const newSubscription = {
      id: generateId(data.subscriptions, 'S'),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      plan: plan.toLowerCase(),
      subscribedAt: new Date().toISOString(),
      status: 'active'
    };

    data.subscriptions.push(newSubscription);
    await writeData('subscriptions.json', data);

    res.status(201).json({
      success: true,
      message: 'Subscription created successfully',
      data: newSubscription
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;