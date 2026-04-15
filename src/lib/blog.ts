export interface BlogPost {
  slug: string
  lang: 'vi' | 'en'
  title: string
  description: string
  date: string
  readingTime: string
  category: string
  tags: string[]
  content: string
}

// Calculate reading time from content
function calcReadingTime(content: string, lang: string): string {
  const words = content.split(/\s+/).length
  const minutes = Math.ceil(words / 200)
  return lang === 'vi' ? `${minutes} phút đọc` : `${minutes} min read`
}

const posts: BlogPost[] = [
  {
    slug: 'tai-sao-doanh-nghiep-can-website',
    lang: 'vi',
    title: 'Tại sao doanh nghiệp cần có website trong năm 2024?',
    description:
      'Phân tích lý do tại sao website là kênh marketing quan trọng nhất cho doanh nghiệp vừa và nhỏ tại Việt Nam.',
    date: '2024-12-15',
    readingTime: '',
    category: 'Website',
    tags: ['website', 'marketing', 'doanh nghiệp'],
    content: `
## Tại sao website quan trọng?

Trong thời đại số hóa, website không chỉ là một trang thông tin — nó là bộ mặt trực tuyến của doanh nghiệp bạn. Theo thống kê, hơn 80% khách hàng tìm kiếm thông tin trực tuyến trước khi quyết định mua hàng.

## Lợi ích của việc có website

### 1. Tăng độ tin cậy
Một website chuyên nghiệp giúp khách hàng tin tưởng doanh nghiệp của bạn hơn. Đây là nơi bạn thể hiện năng lực, kinh nghiệm và các dự án đã thực hiện.

### 2. Tiếp cận khách hàng 24/7
Website hoạt động liên tục, giúp khách hàng tìm thấy bạn bất cứ lúc nào, kể cả ngoài giờ làm việc.

### 3. Tối ưu chi phí marketing
So với quảng cáo truyền thống, website kết hợp SEO mang lại lượng khách hàng ổn định với chi phí thấp hơn nhiều.

### 4. Đo lường hiệu quả
Với các công cụ analytics, bạn có thể theo dõi chính xác hành vi khách hàng và tối ưu chiến lược kinh doanh.

## Kết luận

Đầu tư vào website là đầu tư vào tương lai của doanh nghiệp. Hãy bắt đầu ngay hôm nay để không bỏ lỡ cơ hội tiếp cận hàng triệu khách hàng tiềm năng.
    `.trim(),
  },
  {
    slug: 'why-businesses-need-website',
    lang: 'en',
    title: 'Why does your business need a website in 2024?',
    description:
      'Analysis of why a website is the most important marketing channel for SMEs in Vietnam.',
    date: '2024-12-15',
    readingTime: '',
    category: 'Website',
    tags: ['website', 'marketing', 'business'],
    content: `
## Why is a website important?

In the digital age, a website is not just an information page — it is the online face of your business. Statistics show that over 80% of customers search for information online before making a purchase decision.

## Benefits of having a website

### 1. Increased credibility
A professional website helps customers trust your business more. This is where you showcase your capabilities, experience and completed projects.

### 2. Reach customers 24/7
A website operates continuously, helping customers find you at any time, even outside business hours.

### 3. Optimized marketing costs
Compared to traditional advertising, a website combined with SEO delivers a steady stream of customers at a much lower cost.

### 4. Measurable results
With analytics tools, you can accurately track customer behavior and optimize your business strategy.

## Conclusion

Investing in a website is investing in the future of your business. Start today so you don't miss the opportunity to reach millions of potential customers.
    `.trim(),
  },
  {
    slug: 'zalo-mini-app-xu-huong-2024',
    lang: 'vi',
    title: 'Zalo Mini App: Xu hướng phát triển ứng dụng tại Việt Nam',
    description:
      'Tìm hiểu về Zalo Mini App, nền tảng tiếp cận hơn 75 triệu người dùng Việt Nam mà không cần cài đặt app.',
    date: '2024-11-20',
    readingTime: '',
    category: 'Zalo Mini App',
    tags: ['zalo', 'mini app', 'mobile'],
    content: `
## Zalo Mini App là gì?

Zalo Mini App là các ứng dụng nhỏ chạy trực tiếp trong Zalo, không cần tải về hay cài đặt. Với hơn 75 triệu người dùng Zalo tại Việt Nam, đây là kênh tiếp cận khách hàng cực kỳ hiệu quả.

## Ưu điểm của Zalo Mini App

### 1. Không cần cài đặt
Người dùng truy cập ngay trong Zalo, giảm rào cản sử dụng xuống mức thấp nhất.

### 2. Tích hợp Zalo Pay
Thanh toán trực tiếp qua Zalo Pay, tăng tỷ lệ chuyển đổi đáng kể.

### 3. Viral qua Zalo
Dễ dàng chia sẻ qua tin nhắn và nhóm Zalo, tạo hiệu ứng lan truyền tự nhiên.

## Ai nên làm Zalo Mini App?

- Nhà hàng, quán cafe (đặt món, giao hàng)
- Cửa hàng bán lẻ (catalog, đặt hàng)
- Dịch vụ đặt lịch (spa, phòng khám, salon)
- Chương trình loyalty và tích điểm

## Kết luận

Zalo Mini App là giải pháp tiết kiệm chi phí và hiệu quả cao cho doanh nghiệp muốn tiếp cận khách hàng trên nền tảng phổ biến nhất Việt Nam.
    `.trim(),
  },
  {
    slug: 'zalo-mini-app-trend-2024',
    lang: 'en',
    title: 'Zalo Mini App: App development trend in Vietnam',
    description:
      'Learn about Zalo Mini App, a platform reaching over 75 million Vietnamese users without app installation.',
    date: '2024-11-20',
    readingTime: '',
    category: 'Zalo Mini App',
    tags: ['zalo', 'mini app', 'mobile'],
    content: `
## What is Zalo Mini App?

Zalo Mini Apps are small applications that run directly within Zalo, no download or installation required. With over 75 million Zalo users in Vietnam, this is an extremely effective customer acquisition channel.

## Advantages of Zalo Mini App

### 1. No installation required
Users access directly within Zalo, reducing the barrier to entry to the lowest level.

### 2. Zalo Pay integration
Direct payment via Zalo Pay, significantly increasing conversion rates.

### 3. Viral through Zalo
Easy sharing via messages and Zalo groups, creating natural viral effects.

## Who should build a Zalo Mini App?

- Restaurants, cafes (ordering, delivery)
- Retail stores (catalog, ordering)
- Booking services (spa, clinic, salon)
- Loyalty and rewards programs

## Conclusion

Zalo Mini App is a cost-effective and highly efficient solution for businesses wanting to reach customers on Vietnam's most popular platform.
    `.trim(),
  },
]

// Fill reading times
posts.forEach((post) => {
  post.readingTime = calcReadingTime(post.content, post.lang)
})

export function getAllPosts(lang: string): BlogPost[] {
  return posts
    .filter((p) => p.lang === lang)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string, lang: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug && p.lang === lang)
}

export function getAllPostSlugs(): { lang: string; slug: string }[] {
  return posts.map((p) => ({ lang: p.lang, slug: p.slug }))
}
