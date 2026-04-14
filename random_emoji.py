import random

def main():
    # A list of diverse and fun emojis
    emojis = ['😀', '😂', '🎉', '🚀', '🌟', '💻', '🍕', '🐱', '🎸', '🔥', '✨', '🌈', '🎨', '🧩', '🎈', '❤️', '💡', '🏆', '🎮', '🍄']
    
    # Alternatively, you could use Unicode ranges like this:
    # random_emoji = chr(random.randint(0x1F600, 0x1F64F))
    
    random_emoji = random.choice(emojis)
    print(f"Here is a random emoji for you: {random_emoji}")

if __name__ == "__main__":
    main()
