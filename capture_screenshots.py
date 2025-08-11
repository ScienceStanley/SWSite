from playwright.sync_api import sync_playwright
import time

def capture_sws_screenshots():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        
        # Set viewport to desktop size for consistent screenshots
        page.set_viewport_size({"width": 1440, "height": 900})
        
        base_url = "http://localhost:4323"
        
        # 1. Homepage with new pixel banner
        print("Capturing homepage...")
        page.goto(f"{base_url}/")
        page.wait_for_load_state("networkidle")
        time.sleep(2)  # Allow for any animations
        page.screenshot(path="homepage_pixel_art.png", full_page=True)
        
        # 2. Projects page showing all 4 pixel art project cards
        print("Capturing projects page...")
        page.goto(f"{base_url}/projects")
        page.wait_for_load_state("networkidle")
        time.sleep(2)
        page.screenshot(path="projects_pixel_art.png", full_page=True)
        
        # 3. About page with pixel art hero
        print("Capturing about page...")
        page.goto(f"{base_url}/about")
        page.wait_for_load_state("networkidle")
        time.sleep(2)
        page.screenshot(path="about_pixel_art.png", full_page=True)
        
        # 4. Science Sunday page with pixel art hero
        print("Capturing Science Sunday page...")
        page.goto(f"{base_url}/science-sunday")
        page.wait_for_load_state("networkidle")
        time.sleep(2)
        page.screenshot(path="science_sunday_pixel_art.png", full_page=True)
        
        browser.close()
        print("All screenshots captured successfully!")

if __name__ == "__main__":
    capture_sws_screenshots()