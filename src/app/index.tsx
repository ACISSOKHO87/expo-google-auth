import LoginForm from "@/components/LoginForm";
import { useAuth } from "@/context/auth";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Index() {
    const { user, isLoading, signIn } = useAuth();
    console.log(isLoading);

    if (isLoading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <ActivityIndicator />
            </View>
        );
    }

    if (!user) {
        return <LoginForm />;
    }
    return (
        <View style={styles.container}>
            <Text>{JSON.stringify(user)}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});
