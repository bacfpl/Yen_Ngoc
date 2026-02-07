# Cute Pink Next.js Page

This is a Next.js project created for Yến Ngọc.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open in browser**:
    [http://localhost:3000](http://localhost:3000)

## Customization

### Background Image
The background image is located at `public/images/background.jpg`.
To update the background:
1.  Add your image to `d:\WORKING\Yen_Ngoc\public\images\`.
2.  Rename it to `background.jpg`.
    *(Note: Ensure it is a JPG or PNG file. Create a JPG from your .ai file first if necessary.)*

### Message
To change the recipient name or message, edit `src/app/page.tsx`:
```tsx
<MessageCard
  recipientName="New Name"
  message="Your new message here!"
/>
```
