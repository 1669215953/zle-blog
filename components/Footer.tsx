import Link from 'next/link';
import { Github, Twitter, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-4">zle的个人技术空间</h3>
            <p className="text-gray-400 mb-4">
              专注于分享编程技术、AI工具使用、架构设计和考公考编知识的个人技术博客
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">快速导航</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/programming" className="text-gray-400 hover:text-white transition-colors">
                  编程知识
                </Link>
              </li>
              <li>
                <Link href="/ai-tools" className="text-gray-400 hover:text-white transition-colors">
                  AI工具
                </Link>
              </li>
              <li>
                <Link href="/architecture" className="text-gray-400 hover:text-white transition-colors">
                  架构设计
                </Link>
              </li>
              <li>
                <Link href="/exam" className="text-gray-400 hover:text-white transition-colors">
                  考公考编
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">关于我们</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  关于博主
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  联系方式
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  隐私政策
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                  使用条款
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center space-x-2">
            <span>© 2026 zle的个人技术空间. All rights reserved.</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>Made with love</span>
          </p>
        </div>
      </div>
    </footer>
  );
}