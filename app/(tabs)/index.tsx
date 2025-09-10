import LottieView from 'lottie-react-native';
import * as React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { Avatar, Badge, Button, Caption, Card, Chip, Divider, IconButton, List, Provider as PaperProvider, Paragraph, Snackbar, Surface, Text, Title } from 'react-native-paper';

export default function App() {
  const [favorited, setFavorited] = React.useState(false);
  const [cartCount, setCartCount] = React.useState(0);
  const [wishlistCount, setWishlistCount] = React.useState(0);
  const [snackbarVisible, setSnackbarVisible] = React.useState(false);
  const [snackbarMessage, setSnackbarMessage] = React.useState('');
  const lottieRef = React.useRef<LottieView>(null);

  const onToggleFavorite = () => {
    setFavorited((prev) => !prev);
    // Play the animation each time we tap
    requestAnimationFrame(() => {
      lottieRef.current?.reset();
      lottieRef.current?.play(); // plays full timeline of the JSON
    });
  };

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    showSnackbar('Added to cart!');
  };

  const handleAddToWishlist = () => {
    setWishlistCount(prev => prev + 1);
    showSnackbar('Added to wishlist!');
  };

  const handleShare = () => {
    showSnackbar('Sharing...');
  };

  const handleLearnMore = () => {
    showSnackbar('Learn more clicked');
  };

  const handleGetStarted = () => {
    showSnackbar('Get started clicked');
  };

  return (
    <PaperProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* Header Section */}
          <Surface style={styles.headerSurface} elevation={2}>
            <Title style={styles.headerTitle}>React Native Paper Demo</Title>
            <Paragraph style={styles.headerSubtitle}>
              Showcasing various Paper components with Lottie animations
            </Paragraph>
          </Surface>

          {/* Product Card Section */}
          <View style={styles.section}>
            <Text variant="headlineSmall" style={styles.sectionTitle}>Product Card</Text>
            <ProductCard
              title="Vintage Camera"
              price="$129"
              image="https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop"
              favorited={favorited}
              onToggleFavorite={onToggleFavorite}
              lottieRef={lottieRef}
            />
          </View>

          {/* Chips Section */}
          <View style={styles.section}>
            <Text variant="headlineSmall" style={styles.sectionTitle}>Chips & Tags</Text>
            <View style={styles.chipContainer}>
              <Chip icon="camera" mode="flat" style={styles.chip}>Photography</Chip>
              <Chip icon="headphones" mode="outlined" style={styles.chip}>Audio</Chip>
              <Chip icon="watch" mode="flat" style={styles.chip}>Wearables</Chip>
              <Chip icon="gamepad-variant" mode="outlined" style={styles.chip}>Gaming</Chip>
            </View>
          </View>

          {/* List Section */}
          <View style={styles.section}>
            <Text variant="headlineSmall" style={styles.sectionTitle}>List Items</Text>
            <Card style={styles.listCard}>
              <List.Item
                title="Wireless Headphones"
                description="High-quality audio with noise cancellation"
                left={(props) => <Avatar.Icon {...props} icon="headphones" />}
                right={(props) => <Badge>4.8</Badge>}
              />
              <Divider />
              <List.Item
                title="Smart Watch"
                description="Track your fitness and stay connected"
                left={(props) => <Avatar.Icon {...props} icon="watch" />}
                right={(props) => <Badge>4.9</Badge>}
              />
              <Divider />
              <List.Item
                title="Gaming Mouse"
                description="Precision gaming with RGB lighting"
                left={(props) => <Avatar.Icon {...props} icon="mouse" />}
                right={(props) => <Badge>4.7</Badge>}
              />
            </Card>
          </View>

          {/* Buttons Section */}
          <View style={styles.section}>
            <Text variant="headlineSmall" style={styles.sectionTitle}>Buttons</Text>
            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                icon="cart"
                style={styles.button}
                onPress={handleAddToCart}
              >
                Add to Cart {cartCount > 0 && `(${cartCount})`}
              </Button>
              <Button
                mode="outlined"
                icon="heart"
                style={styles.button}
                onPress={handleAddToWishlist}
              >
                Add to Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
              </Button>
              <Button
                mode="text"
                icon="share"
                style={styles.button}
                onPress={handleShare}
              >
                Share
              </Button>
            </View>
          </View>

          {/* Info Card Section */}
          <View style={styles.section}>
            <Text variant="headlineSmall" style={styles.sectionTitle}>Information Card</Text>
            <Card style={styles.infoCard}>
              <Card.Content>
                <Title>About This Demo</Title>
                <Paragraph>
                  This app demonstrates the integration of React Native Paper components
                  with Lottie animations. The heart animation plays when you tap the
                  favorite button on the product card.
                </Paragraph>
                <Caption style={styles.caption}>
                  Built with React Native Paper and Lottie React Native
                </Caption>
              </Card.Content>
              <Card.Actions>
                <Button mode="text" onPress={handleLearnMore}>Learn More</Button>
                <Button mode="contained" onPress={handleGetStarted}>Get Started</Button>
              </Card.Actions>
            </Card>
          </View>
        </ScrollView>
      </SafeAreaView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2000}
        action={{
          label: 'OK',
          onPress: () => setSnackbarVisible(false),
        }}
      >
        {snackbarMessage}
      </Snackbar>
    </PaperProvider>
  );
}

function ProductCard({
  title,
  price,
  image,
  favorited,
  onToggleFavorite,
  lottieRef,
}: {
  title: string;
  price: string;
  image: string;
  favorited: boolean;
  onToggleFavorite: () => void;
  lottieRef: React.RefObject<LottieView | null>;
}) {
  return (
    <Card style={styles.card} mode="elevated">
      <Card.Cover source={{ uri: image }} />
      <Card.Content style={{ paddingTop: 12 }}>
        <Text variant="titleMedium">{title}</Text>
        <Text variant="titleSmall" style={{ opacity: 0.7, marginTop: 2 }}>
          {price}
        </Text>
      </Card.Content>

      {/* Favorite button + Lottie overlay */}
      <View style={styles.favoriteWrap}>
        <IconButton
          icon={favorited ? 'heart' : 'heart-outline'}
          selected={favorited}
          onPress={onToggleFavorite}
          size={26}
          accessibilityLabel="Toggle favorite"
        />

        {/* Lottie overlay: quick burst when pressed */}
        <View pointerEvents="none" style={styles.lottieOverlay}>
          <LottieView
            ref={lottieRef}
            source={require('../../assets/animations/like.json')}
            loop={false}
            autoPlay={false}
            style={{ width: 90, height: 90 }}
          />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  container: {
    flex: 1,
    padding: 16,
  },
  headerSurface: {
    padding: 20,
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: '#6200ea',
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
    color: '#333',
    fontWeight: '600',
  },
  card: {
    overflow: 'hidden',
    borderRadius: 16,
    marginBottom: 16,
  },
  favoriteWrap: {
    position: 'absolute',
    right: 4,
    top: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottieOverlay: {
    position: 'absolute',
    top: -18,
    right: -14,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginBottom: 8,
  },
  listCard: {
    marginTop: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 8,
  },
  button: {
    marginBottom: 8,
  },
  infoCard: {
    marginTop: 8,
  },
  caption: {
    marginTop: 8,
    fontStyle: 'italic',
  },
});