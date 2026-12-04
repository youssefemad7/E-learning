import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { Studying } from "../Component/landing/studying";
import { Success } from "../Component/landing/success";
import { CloudSoftware } from "../Component/landing/cloud-software";
import { WhatIsTotc } from "../Component/landing/what-is-totc";
import { Classroom } from "../Component/landing/classroom";
import { Features } from "../Component/landing/features";
import { ClassManagement } from "../Component/landing/class-management";
import { Courses } from "../Component/landing/courses";
import { CategoriesSection } from "../Component/courses/categories-section";
import { Testimonials } from "../Component/landing/testimonials";
import { Blog } from "../Component/landing/blog";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        <Studying />
        <Success />
        <CategoriesSection />
        <CloudSoftware />
        <WhatIsTotc />
        <Classroom />
        <Features />
        <ClassManagement />
        <Courses />
        <Testimonials />
        <Blog />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
