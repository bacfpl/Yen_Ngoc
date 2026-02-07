"use client";

import HeartAnimation from '../components/HeartAnimation/HeartAnimation';
import MessageCard from '../components/MessageCard/MessageCard';
import Sparkles from '../components/Sparkles/Sparkles';

export default function Home() {
    return (
        <main style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            position: 'relative',
            width: '100%',
        }}>
            <Sparkles />
            <HeartAnimation />
            <MessageCard
                recipientName="Yến Ngọc"
                message={`From Tija with love\n\nCô gái có đôi mắt cười.\nChúc em có buổi kỉ yếu đáng nhớ bên bạn bè và thầy cô giáo. Em luôn rạng rỡ và xinh đẹp trong mắt anh. Hãy mang cho anh những tấm ảnh của em, anh rất mong chờ đó!`}
            />
        </main>
    );
}
