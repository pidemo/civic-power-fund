# Dynamic Options Script - Setup Guide

This document explains how to set up the `options.js` script in your Webflow project. This script is designed to automatically reorganize your page by moving "Option" items into their correct "Question" containers based on matching IDs.

## How it Works (Simple Explanation)
Think of this script like a mail sorter:
1.  **The Mailboxes (Questions):** The script first finds all the empty question containers on the page. Each container has a unique "address" (ID).
2.  **The Letters (Options):** It then looks for all the answer options scattered on the page. Each option has a "destination address" written on it.
3.  **Sorting:** The script picks up every option and moves it inside the question container that matches its destination address.

## Webflow Setup Instructions

To make this work, you need to add **Custom Attributes** to your elements in the Webflow Designer.

### 1. Setup the Question Container
This is the element where you want the options to appear (inside your Questions Collection List).

1.  Select the **Div Block** or container element inside your Question Collection Item.
2.  Go to the **Settings** panel (Element Settings).
3.  Scroll down to **Custom Attributes**.
4.  Add a new attribute:
    *   **Name:** `data-question-atid`
    *   **Value:** Click the purple dot and connect it to the **ItemATID** field from your Question CMS collection.

### 2. Setup the Option Item
This is the individual answer option element (inside your Options Collection List).

1.  Select the **Div Block** or element that represents a single option.
2.  Go to the **Settings** panel.
3.  Scroll down to **Custom Attributes**.
4.  Add a new attribute:
    *   **Name:** `data-parent-atid`
    *   **Value:** Click the purple dot and connect it to the **ItemATID** field from the parent Question CMS collection.

