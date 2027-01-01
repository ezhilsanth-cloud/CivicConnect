import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import BrandHeader from '../components/BrandHeader';
import {
  DEMO_ACCOUNT,
  INITIAL_ALERTS,
  SAFETY_SERVICES,
} from '../data/safetyData';
import { showNotice } from '../utils/notify';
import { colors, radii } from '../theme';

export default function HomeScreen({ navigation, route }) {
  const user = route?.params?.user || DEMO_ACCOUNT;

  const [locationSharing, setLocationSharing] = useState(true);
  const [safetyAlertsEnabled, setSafetyAlertsEnabled] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredAlerts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return INITIAL_ALERTS;
    return INITIAL_ALERTS.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        item.area.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showNotice('Alerts Updated', 'Community safety alerts are up to date.');
    }, 600);
  };

  const handleReportIncident = () => {
    showNotice(
      'Incident Reporting (Demo)',
      'This button simulates reporting a safety concern in CivicConnect. No real report is sent.'
    );
  };

  const handleSos = () => {
    showNotice(
      'Emergency SOS (Demo)',
      `Simulated SOS triggered. Location sharing is currently ${
        locationSharing ? 'ON' : 'OFF'
      }. No real alert is sent.`
    );
  };

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const getToneColors = (tone) => {
    if (tone === 'warning') {
      return { bg: colors.warningSoft, fg: colors.warning };
    }
    if (tone === 'success') {
      return { bg: colors.successSoft, fg: colors.success };
    }
    return { bg: colors.primarySoft, fg: colors.primary };
  };

  const renderServiceCard = ({ item }) => (
    <TouchableOpacity
      style={styles.serviceCard}
      onPress={() =>
        showNotice(
          item.name,
          `${item.category} · ${item.distance}\n${item.hours}\n\n${item.details}`
        )
      }
    >
      <View style={styles.serviceTop}>
        <View style={styles.serviceIconWrap}>
          <Ionicons name={item.icon} size={18} color={colors.primary} />
        </View>
        <Text style={styles.serviceDistance}>{item.distance}</Text>
      </View>
      <Text style={styles.serviceName} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={styles.serviceHours}>{item.hours}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <BrandHeader
        rightContent={
          <TouchableOpacity
            onPress={handleLogout}
            style={styles.iconButton}
            accessibilityLabel="Log out"
          >
            <Ionicons name="log-out-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.greetingTitle}>Stay safe, {user.username}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <Text style={styles.locationText}>
            {user.location || DEMO_ACCOUNT.location}
          </Text>
        </View>

        <View style={styles.heroBanner}>
          <Text style={styles.heroTitle}>Help is always closer together.</Text>
          <Text style={styles.heroSub}>
            Report a concern, check nearby safe places, and stay informed.
          </Text>
          <View style={styles.actionRow}>
            <View style={styles.actionBtnWrap}>
              <Button
                title="Report Incident"
                color="#0F4EC0"
                onPress={handleReportIncident}
              />
            </View>
            <View style={styles.actionBtnWrap}>
              <Button
                title="Emergency SOS"
                color={colors.danger}
                onPress={handleSos}
              />
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Safety controls</Text>
          <View style={styles.switchItem}>
            <View style={styles.switchInfo}>
              <Text style={styles.switchTitle}>Location sharing</Text>
              <Text style={styles.switchDesc}>
                {locationSharing ? 'Enabled on this device' : 'Disabled'}
              </Text>
            </View>
            <Switch
              value={locationSharing}
              onValueChange={setLocationSharing}
              trackColor={{ false: '#CBD5E1', true: '#93C5FD' }}
              thumbColor={locationSharing ? colors.primary : '#F8FAFC'}
              activeThumbColor={colors.primary}
            />
          </View>
          <View style={[styles.switchItem, styles.switchDivider]}>
            <View style={styles.switchInfo}>
              <Text style={styles.switchTitle}>Community alerts</Text>
              <Text style={styles.switchDesc}>
                {safetyAlertsEnabled ? 'Showing nearby notices' : 'Alerts muted'}
              </Text>
            </View>
            <Switch
              value={safetyAlertsEnabled}
              onValueChange={setSafetyAlertsEnabled}
              trackColor={{ false: '#CBD5E1', true: '#93C5FD' }}
              thumbColor={safetyAlertsEnabled ? colors.primary : '#F8FAFC'}
              activeThumbColor={colors.primary}
            />
          </View>
        </View>

        <Text style={styles.sectionHeading}>Nearby safety services</Text>
        <FlatList
          data={SAFETY_SERVICES}
          keyExtractor={(item) => item.id}
          renderItem={renderServiceCard}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.servicesList}
        />

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Community safety alerts</Text>
          <TouchableOpacity onPress={handleRefresh} style={styles.refreshBtn}>
            {isRefreshing ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <>
                <Ionicons name="refresh" size={14} color={colors.primary} />
                <Text style={styles.refreshText}>Refresh</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.searchWrap}>
          <Ionicons
            name="search-outline"
            size={18}
            color={colors.textMuted}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search alerts by area or keyword..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {!safetyAlertsEnabled ? (
          <View style={styles.mutedNotice}>
            <Text style={styles.mutedNoticeText}>
              Community alerts are turned off.
            </Text>
          </View>
        ) : filteredAlerts.length === 0 ? (
          <View style={styles.mutedNotice}>
            <Text style={styles.mutedNoticeText}>
              No alerts matched "{searchQuery}".
            </Text>
          </View>
        ) : (
          filteredAlerts.map((item) => {
            const tone = getToneColors(item.tone);
            return (
              <View key={item.id} style={styles.alertCard}>
                <View style={styles.alertTopRow}>
                  <View style={[styles.badge, { backgroundColor: tone.bg }]}>
                    <Text style={[styles.badgeText, { color: tone.fg }]}>
                      {item.type}
                    </Text>
                  </View>
                  <Text style={styles.alertArea}>{item.area}</Text>
                </View>
                <Text style={styles.alertTitle}>{item.title}</Text>
                <Text style={styles.alertMessage}>{item.message}</Text>
                <Text style={styles.alertTime}>{item.time}</Text>
              </View>
            );
          })
        )}

        <View style={styles.logoutWrap}>
          <Button title="Log Out" color={colors.primary} onPress={handleLogout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  greetingTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
    marginBottom: 14,
  },
  locationText: {
    fontSize: 13,
    color: colors.textMuted,
  },
  heroBanner: {
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    padding: 18,
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.surface,
    marginBottom: 5,
  },
  heroSub: {
    fontSize: 13,
    color: '#DBEAFE',
    lineHeight: 18,
    marginBottom: 14,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtnWrap: {
    flex: 1,
    borderRadius: radii.sm,
    overflow: 'hidden',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.text,
  },
  sectionHeading: {
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 8,
  },
  switchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  switchDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: 2,
    paddingTop: 10,
  },
  switchInfo: {
    flex: 1,
    paddingRight: 10,
  },
  switchTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  switchDesc: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 1,
  },
  servicesList: {
    paddingBottom: 14,
  },
  serviceCard: {
    width: 162,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: 13,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 10,
  },
  serviceTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  serviceIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceDistance: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  serviceName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  serviceHours: {
    fontSize: 11.5,
    color: colors.textMuted,
  },
  refreshBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  refreshText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.primary,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
  },
  alertCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  alertTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  badgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  alertArea: {
    fontSize: 11.5,
    color: colors.textMuted,
  },
  alertTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  alertMessage: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
    marginBottom: 6,
  },
  alertTime: {
    fontSize: 11.5,
    color: colors.textMuted,
  },
  mutedNotice: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  mutedNoticeText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  logoutWrap: {
    marginTop: 8,
    borderRadius: radii.sm,
    overflow: 'hidden',
  },
});
